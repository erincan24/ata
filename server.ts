import 'dotenv/config';
import express, { type Request, type Response } from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import * as cheerio from 'cheerio';
import { GoogleGenAI, Type } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(express.json({ limit: '2mb' }));

function getGeminiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    throw new Error(
      'GEMINI_API_KEY bulunamadı. Lütfen AI Studio Ayarlar > Secrets panelinden geçerli bir anahtar tanımlayın.'
    );
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

function isPrivateOrLoopbackHost(hostname: string): boolean {
  const lower = hostname.toLowerCase().trim();
  if (
    lower === 'localhost' ||
    lower === '127.0.0.1' ||
    lower === '::1' ||
    lower === '0.0.0.0' ||
    lower.endsWith('.local') ||
    lower.endsWith('.internal')
  ) {
    return true;
  }
  // Block raw IPv4 private / link-local ranges
  const ipv4Match = /^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/.exec(lower);
  if (ipv4Match) {
    const a = Number(ipv4Match[1]);
    const b = Number(ipv4Match[2]);
    if (a === 10) return true;
    if (a === 127) return true;
    if (a === 169 && b === 254) return true;
    if (a === 172 && b >= 16 && b <= 31) return true;
    if (a === 192 && b === 168) return true;
    if (a === 0) return true;
  }
  return false;
}

/**
 * Validates that an external URL belongs strictly to official MEB portals (*.meb.gov.tr)
 * over HTTP/HTTPS and never targets loopback or internal metadata addresses.
 */
function validateMebUrl(rawUrl: string): URL | null {
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
      return null;
    }
    const host = parsed.hostname.toLowerCase();
    if (isPrivateOrLoopbackHost(host)) {
      return null;
    }
    if (host === 'meb.gov.tr' || host.endsWith('.meb.gov.tr')) {
      return parsed;
    }
    return null;
  } catch {
    return null;
  }
}

interface RawPortalExtract {
  portalUrl: string;
  items: Array<{
    title: string;
    url: string;
    snippet: string;
    dateHint: string;
    images: string[];
  }>;
  status: 'ok' | 'timeout_or_blocked';
}

async function crawlMebPortal(portalUrl: string): Promise<RawPortalExtract> {
  const safeUrl = validateMebUrl(portalUrl);
  if (!safeUrl) {
    return { portalUrl, items: [], status: 'timeout_or_blocked' };
  }

  try {
    const response = await fetch(safeUrl.toString(), {
      method: 'GET',
      redirect: 'follow',
      signal: AbortSignal.timeout(6500),
      headers: {
        'User-Agent': 'Mozilla/5.0 (compatible; ErzincanEgitimDergisiBot/1.0)',
        Accept: 'text/html,application/xhtml+xml',
      },
    });

    const finalValid = validateMebUrl(response.url || safeUrl.toString());
    if (!finalValid || !response.ok) {
      return { portalUrl, items: [], status: 'timeout_or_blocked' };
    }

    const html = await response.text();
    const $ = cheerio.load(html);
    const items: RawPortalExtract['items'] = [];
    const seenLinks = new Set<string>();

    $('a').each((_, el) => {
      if (items.length >= 14) return;
      const href = $(el).attr('href');
      const text = $(el).text().replace(/\s+/g, ' ').trim();
      if (!href || text.length < 18 || text.length > 220) return;

      const lowerHref = href.toLowerCase();
      if (
        lowerHref.includes('icerik') ||
        lowerHref.includes('haber') ||
        lowerHref.includes('etkinlik') ||
        lowerHref.includes('proje') ||
        lowerHref.includes('duyuru')
      ) {
        try {
          const absUrl = new URL(href, finalValid.origin).toString();
          if (!validateMebUrl(absUrl) || seenLinks.has(absUrl)) return;
          seenLinks.add(absUrl);

          const parentImg = $(el).closest('div, li, article').find('img').first().attr('src');
          const images: string[] = [];
          if (parentImg) {
            const absImg = new URL(parentImg, finalValid.origin).toString();
            if (validateMebUrl(absImg)) {
              images.push(absImg);
            }
          }

          items.push({
            title: text,
            url: absUrl,
            snippet: text,
            dateHint: 'Eylül–Aralık 2026',
            images,
          });
        } catch {
          // Ignore malformed relative href
        }
      }
    });

    return { portalUrl, items, status: items.length > 0 ? 'ok' : 'timeout_or_blocked' };
  } catch {
    return { portalUrl, items: [], status: 'timeout_or_blocked' };
  }
}

function getGeminiErrorStatus(err: unknown): { status: number; message: string } {
  const msg = err instanceof Error ? err.message : 'Bilinmeyen sunucu hatası';
  if (msg.includes('403') || msg.includes('PERMISSION_DENIED') || msg.includes('API_KEY_INVALID')) {
    return {
      status: 403,
      message: 'Gemini API anahtarı geçersiz veya yetkisiz. Lütfen Ayarlar > Secrets panelini kontrol edin.',
    };
  }
  if (msg.includes('429') || msg.includes('RESOURCE_EXHAUSTED')) {
    return {
      status: 429,
      message: 'Gemini API kota sınırına ulaşıldı. Lütfen kısa bir süre sonra yeniden deneyin.',
    };
  }
  return { status: 500, message: msg };
}

app.get('/api/health', (_req: Request, res: Response) => {
  res.json({ ok: true, service: 'erzincan-meb-magazine-workflow' });
});

app.get('/api/media-proxy', async (req: Request, res: Response) => {
  const rawUrl = typeof req.query.url === 'string' ? req.query.url : '';
  const safeUrl = validateMebUrl(rawUrl);
  if (!safeUrl) {
    res.status(400).json({ error: 'Yalnızca resmî *.meb.gov.tr medya adresleri desteklenir.' });
    return;
  }

  try {
    const upstream = await fetch(safeUrl.toString(), {
      signal: AbortSignal.timeout(7000),
      headers: { 'User-Agent': 'ErzincanEgitimDergisiMedia/1.0' },
    });
    const contentType = upstream.headers.get('content-type') || '';
    if (!upstream.ok || !contentType.startsWith('image/')) {
      res.status(404).end();
      return;
    }
    const arrayBuffer = await upstream.arrayBuffer();
    res.setHeader('Content-Type', contentType);
    res.setHeader('Cache-Control', 'public, max-age=3600');
    res.send(Buffer.from(arrayBuffer));
  } catch {
    res.status(502).end();
  }
});

/**
 * Stage 1: Opus Scanner Agent
 * Crawls allowlisted *.meb.gov.tr portals + runs Gemini Google Search Grounding for Erzincan student events.
 */
app.post('/api/workflow/scan', async (req: Request, res: Response) => {
  try {
    const body = req.body as { portals?: string[]; periodLabel?: string };
    const portals = Array.isArray(body?.portals) && body.portals.length > 0
      ? body.portals.slice(0, 8)
      : [
          'https://erzincan.meb.gov.tr',
          'https://erzincanfenlisesi.meb.gov.tr',
          'https://kemaliye.meb.gov.tr',
          'https://refahiye.meb.gov.tr',
        ];
    const periodLabel = typeof body?.periodLabel === 'string' && body.periodLabel.trim()
      ? body.periodLabel.trim()
      : 'Eylül, Ekim, Kasım ve Aralık 2026';

    const crawlResults = await Promise.all(portals.map((p) => crawlMebPortal(p)));
    const directItems = crawlResults.flatMap((r) => r.items);
    const liveSitesReached = crawlResults.filter((r) => r.status === 'ok').length;

    const ai = getGeminiClient();

    // Use Google Search grounding to find real Erzincan MEB school student activities
    const searchPrompt = `
Sen Erzincan İl Millî Eğitim Müdürlüğü Dijital Etkinlik Dergisi için çalışan "Opus Web Tarama Ajanı"sın.
Hedef dönem: ${periodLabel}.
Görev: erzincan.meb.gov.tr ve Erzincan ilçe/okul MEB web sitelerinden (Merkez, Kemaliye, Refahiye, Üzümlü, Tercan, Çayırlı, İliç, Kemah, Otlukbeli) öğrencilerin yaptığı sanatsal, bilimsel (TÜBİTAK, TEKNOFEST, BİLSEM), kültürel, sosyal ve sportif faaliyetleri, yarışma derecelerini araştır.
Ayrıca filtre testinde kullanılmak üzere (gerçek sitelerde sıkça görülen) 2 adet kurumsal/protokol ziyareti başlığını da aday havuzuna ekle ki değerlendirici ajanlar bunları eleyebilsin.

Aşağıdaki doğrudan web taramasından gelen ham başlıkları da dikkate al:
${JSON.stringify(directItems.slice(0, 15))}

Araştırma sonuçlarını Türkçe özetle ve kaynak linklerini belirt.
`;

    const searchResponse = await ai.models.generateContent({
      model: 'gemini-4-hydrogen',
      contents: searchPrompt,
      config: {
        tools: [{ googleSearch: {} }],
      },
    });

    const groundingChunks = searchResponse.candidates?.[0]?.groundingMetadata?.groundingChunks ?? [];
    const groundedSources = groundingChunks
      .map((chunk) => chunk.web)
      .filter((w): w is { uri: string; title: string } => Boolean(w?.uri))
      .slice(0, 12);

    // Convert findings into structured candidate array via JSON schema
    const structResponse = await ai.models.generateContent({
      model: 'gemini-4-hydrogen',
      contents: `Aşağıdaki tarama bulgularından ve doğrudan site çıktılarından dergi değerlendirmesi için 10 adet aday etkinlik kaydı üret.
Her kayıtta okul adı, ilçe, tarih (${periodLabel} aralığında), kaynak meb.gov.tr URL'si ve kısa özet yer alsın.
En az 8 tanesi gerçekçi öğrenci merkezli sanat/bilim/kültür/spor/yarışma faaliyeti olsun, 2 tanesi ise değerlendirici ajanların eleme testini doğrulamak için kurumsal ziyaret veya idari toplantı niteliğinde olsun.

Tarama Özeti:
${searchResponse.text ?? ''}

Doğrudan HTML Çıktıları:
${JSON.stringify(directItems.slice(0, 12))}`,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.STRING },
              title: { type: Type.STRING },
              schoolName: { type: Type.STRING },
              district: { type: Type.STRING },
              sourceUrl: { type: Type.STRING },
              publishedDate: { type: Type.STRING },
              rawSummary: { type: Type.STRING },
            },
            required: ['id', 'title', 'schoolName', 'district', 'sourceUrl', 'publishedDate', 'rawSummary'],
          },
        },
      },
    });

    const parsed = JSON.parse((structResponse.text ?? '[]').trim()) as Array<{
      id: string;
      title: string;
      schoolName: string;
      district: string;
      sourceUrl: string;
      publishedDate: string;
      rawSummary: string;
    }>;

    const candidates = parsed.map((item, idx) => {
      const safeSource = validateMebUrl(item.sourceUrl) ? item.sourceUrl : 'https://erzincan.meb.gov.tr';
      const matchingDirect = directItems.find((d) => d.url === safeSource);
      return {
        id: item.id || `scan-${Date.now()}-${idx + 1}`,
        title: item.title,
        schoolName: item.schoolName,
        district: item.district,
        sourceUrl: safeSource,
        publishedDate: item.publishedDate,
        rawSummary: item.rawSummary,
        imageUrls: matchingDirect?.images ?? [],
      };
    });

    res.json({
      candidates,
      crawledCount: directItems.length,
      liveSitesReached,
      portalsChecked: portals.length,
      groundedSources,
    });
  } catch (err) {
    const mapped = getGeminiErrorStatus(err);
    res.status(mapped.status).json({ error: mapped.message });
  }
});

/**
 * Stage 2: Two Independent Evaluator Agents (Ajan A & Ajan B) + Dual-Consensus Gate
 */
app.post('/api/workflow/evaluate', async (req: Request, res: Response) => {
  try {
    const body = req.body as { candidates?: Array<Record<string, unknown>> };
    const candidates = Array.isArray(body?.candidates) ? body.candidates.slice(0, 20) : [];
    if (candidates.length === 0) {
      res.status(400).json({ error: 'Değerlendirilecek aday haber listesi boş.' });
      return;
    }

    const ai = getGeminiClient();

    const evalSchema = {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          id: { type: Type.STRING },
          approved: { type: Type.BOOLEAN },
          score: { type: Type.INTEGER },
          category: { type: Type.STRING },
          reason: { type: Type.STRING },
          isInstitutionalNoise: { type: Type.BOOLEAN },
        },
        required: ['id', 'approved', 'score', 'category', 'reason', 'isInstitutionalNoise'],
      },
    };

    const candidatePayload = JSON.stringify(
      candidates.map((c) => ({
        id: c.id,
        title: c.title,
        schoolName: c.schoolName,
        district: c.district,
        rawSummary: c.rawSummary,
      }))
    );

    const [agentARes, agentBRes] = await Promise.all([
      ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: `Aday listesini incele ve her bir ID için kararını ver:\n${candidatePayload}`,
        config: {
          systemInstruction:
            'Sen Bağımsız Ajan A (Pedagoji ve Öğrenci Odaklılık Değerlendiricisi) olarak görev yapıyorsun. KURAL: Öğrencilerin aktif üretim yaptığı sanatsal, bilimsel, sosyal, kültürel ve sportif faaliyetleri ONAYLA (approved: true, isInstitutionalNoise: false). Makam/protokol ziyaretleri, müdür toplantıları, teftiş veya idari duyuruları KESİNLİKLE REDDET (approved: false, isInstitutionalNoise: true, category: "Kurumsal Ziyaret / Kapsam Dışı"). Kategoriler yalnızca şunlardan biri olabilir: "Bilim ve Teknoloji", "Sanat ve Tasarım", "Kültür ve Edebiyat", "Spor ve Başarı", "Sosyal Sorumluluk", "Doğa ve Çevre", "Kurumsal Ziyaret / Kapsam Dışı".',
          responseMimeType: 'application/json',
          responseSchema: evalSchema,
          seed: 101,
        },
      }),
      ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: `Aday listesini dergi editörü gözüyle bağımsız değerlendir ve her bir ID için kararını ver:\n${candidatePayload}`,
        config: {
          systemInstruction:
            'Sen Bağımsız Ajan B (Editoryal Kalite, Özgünlük ve Dergi Değeri Değerlendiricisi) olarak görev yapıyorsun. KURAL: Okuyucunun ilgisini çekecek, görselleştirilebilir, ilham verici öğrenci başarıları ve yarışma/sergi/proje etkinliklerini ONAYLA (approved: true, score 70-100). Sıradan idari bilgilendirmeleri, kurumsal ziyaretleri ve öğrenci emeği zayıf kalan toplantıları REDDET (approved: false, isInstitutionalNoise: true, category: "Kurumsal Ziyaret / Kapsam Dışı"). Kategoriler yalnızca şunlardan biri olabilir: "Bilim ve Teknoloji", "Sanat ve Tasarım", "Kültür ve Edebiyat", "Spor ve Başarı", "Sosyal Sorumluluk", "Doğa ve Çevre", "Kurumsal Ziyaret / Kapsam Dışı".',
          responseMimeType: 'application/json',
          responseSchema: evalSchema,
          seed: 202,
        },
      }),
    ]);

    type VerdictItem = {
      id: string;
      approved: boolean;
      score: number;
      category: string;
      reason: string;
      isInstitutionalNoise: boolean;
    };

    const verdictsA = JSON.parse((agentARes.text ?? '[]').trim()) as VerdictItem[];
    const verdictsB = JSON.parse((agentBRes.text ?? '[]').trim()) as VerdictItem[];

    const mapA = new Map(verdictsA.map((v) => [v.id, v]));
    const mapB = new Map(verdictsB.map((v) => [v.id, v]));

    const evaluated = candidates.map((c) => {
      const id = String(c.id);
      const a = mapA.get(id) ?? {
        id,
        approved: false,
        score: 40,
        category: 'Kurumsal Ziyaret / Kapsam Dışı',
        reason: 'Ajan A değerlendirme çıktısı eşleşmedi.',
        isInstitutionalNoise: true,
      };
      const b = mapB.get(id) ?? {
        id,
        approved: false,
        score: 40,
        category: 'Kurumsal Ziyaret / Kapsam Dışı',
        reason: 'Ajan B değerlendirme çıktısı eşleşmedi.',
        isInstitutionalNoise: true,
      };

      const consensus =
        a.approved && b.approved ? 'approved' : a.approved || b.approved ? 'split' : 'rejected';

      return {
        ...c,
        agentA: a,
        agentB: b,
        consensus,
        combinedScore: Math.round((a.score + b.score) / 2),
      };
    });

    // Sort approved highest score first (important events first!)
    evaluated.sort((x, y) => {
      const rankWeight = { approved: 3, split: 2, rejected: 1 };
      const diff = rankWeight[y.consensus as keyof typeof rankWeight] - rankWeight[x.consensus as keyof typeof rankWeight];
      if (diff !== 0) return diff;
      return y.combinedScore - x.combinedScore;
    });

    res.json({ evaluated });
  } catch (err) {
    const mapped = getGeminiErrorStatus(err);
    res.status(mapped.status).json({ error: mapped.message });
  }
});

/**
 * Stage 3: CEO Deep Content Fetch & Editorial Spread Curation
 */
app.post('/api/workflow/curate-issue', async (req: Request, res: Response) => {
  try {
    const body = req.body as {
      approvedCandidates?: Array<{
        id: string;
        title: string;
        schoolName: string;
        district: string;
        sourceUrl: string;
        publishedDate: string;
        rawSummary: string;
        imageUrls?: string[];
        agentA?: { reason?: string; score?: number; category?: string };
        agentB?: { reason?: string; score?: number; category?: string };
      }>;
    };

    const approved = Array.isArray(body?.approvedCandidates) ? body.approvedCandidates.slice(0, 12) : [];
    if (approved.length === 0) {
      res.status(400).json({ error: 'Dergi dizgisine alınacak çift-onaylı etkinlik bulunamadı.' });
      return;
    }

    // Best-effort deep HTML read on *.meb.gov.tr URLs
    const enriched = await Promise.all(
      approved.map(async (item) => {
        let deepText = '';
        const safeUrl = validateMebUrl(item.sourceUrl);
        if (safeUrl && safeUrl.pathname.length > 2) {
          try {
            const resp = await fetch(safeUrl.toString(), {
              signal: AbortSignal.timeout(4500),
              headers: { 'User-Agent': 'ErzincanEgitimDergisiCEO/1.0' },
            });
            if (resp.ok && validateMebUrl(resp.url || safeUrl.toString())) {
              const html = await resp.text();
              const $ = cheerio.load(html);
              deepText = $('p')
                .map((_, el) => $(el).text().trim())
                .get()
                .filter((t) => t.length > 30)
                .slice(0, 4)
                .join(' ');
            }
          } catch {
            // Fall back to summary
          }
        }
        return {
          ...item,
          deepText: deepText || item.rawSummary,
        };
      })
    );

    const ai = getGeminiClient();
    const response = await ai.models.generateContent({
      model: 'gemini-4-hydrogen',
      contents: `Aşağıdaki çift-onaylı Erzincan okul etkinliklerini, bir kültür ve eğitim dergisi kalitesinde derinlemesine Türkçe dergi sayfalarına dönüştür.
En önemli ve ilgi çekici olayları ilk sıralara koy.
Veriler:
${JSON.stringify(enriched)}`,
      config: {
        systemInstruction:
          'Sen Erzincan İl Millî Eğitim Müdürlüğü Dergisi CEO Baş Editörüsün. Her etkinlik için zarif bir dergi başlığı, alt başlık, vurucu bir alıntı (pullQuote), 2 akıcı dergi paragrafı, 2 somut kazanım maddesi (highlights) ve uygun bir görsel motif ("robotics" | "copper" | "science" | "music" | "literature" | "sports" | "botanical" | "astronomy" | "architecture" | "textile" | "geometry" | "theater") üret.',
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.STRING },
              title: { type: Type.STRING },
              subtitle: { type: Type.STRING },
              category: { type: Type.STRING },
              schoolName: { type: Type.STRING },
              district: { type: Type.STRING },
              eventDate: { type: Type.STRING },
              sourceUrl: { type: Type.STRING },
              svgMotif: { type: Type.STRING },
              figureCaption: { type: Type.STRING },
              pullQuote: { type: Type.STRING },
              bodyParagraphs: { type: Type.ARRAY, items: { type: Type.STRING } },
              highlights: { type: Type.ARRAY, items: { type: Type.STRING } },
            },
            required: [
              'id',
              'title',
              'subtitle',
              'category',
              'schoolName',
              'district',
              'eventDate',
              'sourceUrl',
              'svgMotif',
              'figureCaption',
              'pullQuote',
              'bodyParagraphs',
              'highlights',
            ],
          },
        },
      },
    });

    const curatedArticles = JSON.parse((response.text ?? '[]').trim());
    res.json({ curatedArticles });
  } catch (err) {
    const mapped = getGeminiErrorStatus(err);
    res.status(mapped.status).json({ error: mapped.message });
  }
});

async function startServer() {
  const PORT = Number(process.env.PORT) || 3000;

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    if (fs.existsSync(distPath)) {
      app.use(express.static(distPath));
      app.get('*', (_req, res) => {
        res.sendFile(path.join(distPath, 'index.html'));
      });
    }
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
