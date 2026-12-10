import React, { useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  ExternalLink,
  Layers,
  Loader2,
  Play,
  RotateCcw,
  ShieldCheck,
  XCircle,
} from 'lucide-react';
import { ANNUAL_PUBLICATION_SCHEDULE, ERZINCAN_MEB_PORTALS } from '../data/erzincanDirectory';
import { INITIAL_WORKFLOW_AUDIT_SAMPLE } from '../data/initialIssue';
import {
  EventCategory,
  MagazineArticle,
  MagazineIssue,
  SvgMotif,
  WorkflowCandidate,
} from '../types/magazine';

interface WorkflowStudioProps {
  currentIssue: MagazineIssue;
  isCustomIssue: boolean;
  onPublishCuratedArticles: (articles: MagazineArticle[]) => void;
  onResetDefaultIssue: () => void;
}

const VALID_CATEGORIES: EventCategory[] = [
  'Bilim ve Teknoloji',
  'Sanat ve Tasarım',
  'Kültür ve Edebiyat',
  'Spor ve Başarı',
  'Sosyal Sorumluluk',
  'Doğa ve Çevre',
];

const VALID_MOTIFS: SvgMotif[] = [
  'robotics',
  'copper',
  'science',
  'music',
  'literature',
  'sports',
  'botanical',
  'astronomy',
  'architecture',
  'textile',
  'geometry',
  'theater',
];

export const WorkflowStudio: React.FC<WorkflowStudioProps> = ({
  currentIssue,
  isCustomIssue,
  onPublishCuratedArticles,
  onResetDefaultIssue,
}) => {
  const [selectedPortals, setSelectedPortals] = useState<string[]>([
    'https://erzincan.meb.gov.tr',
    'https://erzincanfenlisesi.meb.gov.tr',
    'https://kemaliye.meb.gov.tr',
    'https://refahiye.meb.gov.tr',
  ]);
  const [candidates, setCandidates] = useState<WorkflowCandidate[]>(INITIAL_WORKFLOW_AUDIT_SAMPLE);
  const [groundedSources, setGroundedSources] = useState<Array<{ uri: string; title: string }>>([]);
  const [scanSummary, setScanSummary] = useState<string>(
    'Sayı 01 (Eylül–Aralık 2026) için 30 sayfalık aktif dergi yayında. Aşağıdaki çoklu ajan iş akışını çalıştırarak *.meb.gov.tr portallarını canlı tarayabilir ve yeni adayları iki bağımsız ajan denetiminden geçirebilirsiniz.'
  );
  const [activeStage, setActiveStage] = useState<'idle' | 'scanning' | 'evaluating' | 'curating'>('idle');
  const [completedStages, setCompletedStages] = useState<{
    scan: boolean;
    evaluate: boolean;
    curate: boolean;
  }>({ scan: false, evaluate: false, curate: false });
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [filterTab, setFilterTab] = useState<'all' | 'approved' | 'split' | 'rejected'>('all');

  const togglePortal = (url: string) => {
    setSelectedPortals((prev) =>
      prev.includes(url) ? prev.filter((u) => u !== url) : [...prev, url]
    );
  };

  const handleRunScan = async () => {
    if (selectedPortals.length === 0) {
      setErrorMsg('Lütfen taranacak en az bir Erzincan MEB portalı seçin.');
      return;
    }
    setErrorMsg(null);
    setActiveStage('scanning');
    try {
      const resp = await fetch('/api/workflow/scan', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          portals: selectedPortals,
          periodLabel: currentIssue.periodLabel,
        }),
      });
      const data = await resp.json();
      if (!resp.ok) {
        throw new Error(data.error || 'Tarama işlemi başarısız oldu.');
      }
      setCandidates(data.candidates ?? []);
      setGroundedSources(data.groundedSources ?? []);
      setCompletedStages({ scan: true, evaluate: false, curate: false });
      setScanSummary(
        `Opus Tarama Ajanı ${data.portalsChecked} portalı kontrol etti (${data.liveSitesReached} siteden canlı HTML akışı, ${data.candidates?.length ?? 0} aday olay derlendi). Şimdi İki Bağımsız Ajan değerlendirmesini başlatabilirsiniz.`
      );
      setFilterTab('all');
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Tarama sırasında hata oluştu.');
    } finally {
      setActiveStage('idle');
    }
  };

  const handleRunDualEvaluation = async () => {
    if (candidates.length === 0) return;
    setErrorMsg(null);
    setActiveStage('evaluating');
    try {
      const resp = await fetch('/api/workflow/evaluate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ candidates }),
      });
      const data = await resp.json();
      if (!resp.ok) {
        throw new Error(data.error || 'Çift ajan değerlendirmesi başarısız oldu.');
      }
      const evaluated: WorkflowCandidate[] = data.evaluated ?? [];
      setCandidates(evaluated);
      setCompletedStages((prev) => ({ ...prev, evaluate: true }));

      const dualCount = evaluated.filter((c) => c.consensus === 'approved').length;
      const splitCount = evaluated.filter((c) => c.consensus === 'split').length;
      const rejectedCount = evaluated.filter((c) => c.consensus === 'rejected').length;

      setScanSummary(
        `İki Bağımsız Ajan (Ajan A & Ajan B) değerlendirmesi tamamlandı: ${dualCount} çift-onaylı etkinlik dergiye seçildi, ${splitCount} tek-onaylı kayıt beklemeye alındı, ${rejectedCount} kurumsal ziyaret/kapsam dışı kayıt elendi.`
      );
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Değerlendirme sırasında hata oluştu.');
    } finally {
      setActiveStage('idle');
    }
  };

  const handleCurateAndPublish = async () => {
    const dualApproved = candidates.filter((c) => c.consensus === 'approved');
    if (dualApproved.length === 0) {
      setErrorMsg('Dergi dizgisine alınacak çift-onaylı etkinlik bulunmuyor. Önce 2. aşamayı çalıştırın.');
      return;
    }
    setErrorMsg(null);
    setActiveStage('curating');
    try {
      const resp = await fetch('/api/workflow/curate-issue', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ approvedCandidates: dualApproved }),
      });
      const data = await resp.json();
      if (!resp.ok) {
        throw new Error(data.error || 'CEO derin analiz ve dizgi başarısız oldu.');
      }

      const rawArticles = Array.isArray(data.curatedArticles) ? data.curatedArticles : [];
      const mappedArticles: MagazineArticle[] = rawArticles.map((item: Record<string, unknown>, idx: number) => {
        const catStr = String(item.category ?? '');
        const category = VALID_CATEGORIES.includes(catStr as EventCategory)
          ? (catStr as EventCategory)
          : 'Bilim ve Teknoloji';
        const motifStr = String(item.svgMotif ?? '');
        const svgMotif = VALID_MOTIFS.includes(motifStr as SvgMotif)
          ? (motifStr as SvgMotif)
          : 'science';
        const sourceCandidate = dualApproved.find((c) => c.id === item.id);
        const proxiedImage =
          sourceCandidate?.imageUrls?.[0] && sourceCandidate.imageUrls[0].includes('meb.gov.tr')
            ? `/api/media-proxy?url=${encodeURIComponent(sourceCandidate.imageUrls[0])}`
            : sourceCandidate?.imageUrls?.[0];

        return {
          id: String(item.id || `curated-${Date.now()}-${idx}`),
          pageNumber: idx + 1,
          title: String(item.title || 'Öğrenci Etkinliği'),
          subtitle: String(item.subtitle || ''),
          category,
          priorityTier: 1,
          schoolName: String(item.schoolName || 'Erzincan MEB Okulu'),
          district: String(item.district || 'Merkez'),
          eventDate: String(item.eventDate || 'Aralık 2026'),
          sourceUrl: String(item.sourceUrl || 'https://erzincan.meb.gov.tr'),
          imageUrl: proxiedImage,
          svgMotif,
          figureCaption: String(item.figureCaption || 'Öğrenci etkinliği arşiv kaydı.'),
          pullQuote: String(item.pullQuote || ''),
          bodyParagraphs: Array.isArray(item.bodyParagraphs)
            ? item.bodyParagraphs.map(String)
            : [String(item.subtitle || '')],
          highlights: Array.isArray(item.highlights) ? item.highlights.map(String) : [],
          agentAudit: {
            agentAApproved: true,
            agentANote: sourceCandidate?.agentA?.reason || 'Ajan A tarafından onaylandı.',
            agentBApproved: true,
            agentBNote: sourceCandidate?.agentB?.reason || 'Ajan B tarafından onaylandı.',
            ceoDecision: 'Canlı CEO iş akışı ile çift ajan onayı sonrası ön sayfalara eklendi.',
          },
        };
      });

      setCompletedStages((prev) => ({ ...prev, curate: true }));
      onPublishCuratedArticles(mappedArticles);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'CEO dizgi işlemi sırasında hata oluştu.');
    } finally {
      setActiveStage('idle');
    }
  };

  const filteredCandidates = candidates.filter((c) => {
    if (filterTab === 'all') return true;
    return c.consensus === filterTab;
  });

  const dualApprovedCount = candidates.filter((c) => c.consensus === 'approved').length;
  const splitCount = candidates.filter((c) => c.consensus === 'split').length;
  const rejectedCount = candidates.filter((c) => c.consensus === 'rejected').length;

  return (
    <section className="space-y-10">
      {/* Header */}
      <div className="pb-6 border-b border-stone-200 dark:border-stone-800 flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-widest text-[#9A3412] dark:text-[#E07A4B] font-semibold">
            CEO Orkestrasyon & Çoklu Ajan İş Akışı
          </p>
          <h2 className="mt-2 text-3xl sm:text-4xl font-editorial font-semibold text-stone-900 dark:text-stone-50 [text-wrap:balance]">
            Yayın Planı ve Çift-Ajan Seçim Konsolu
          </h2>
          <p className="mt-2 text-sm text-stone-600 dark:text-stone-300 max-w-2xl">
            Web siteleri Opus Tarama Ajanı ile taranır, ardından iki bağımsız ajan (Ajan A ve Ajan B) kurumsal ziyaretleri eleyerek yalnızca çift onay alan öğrenci faaliyetlerini 30 sayfalık dergiye taşır.
          </p>
        </div>

        {isCustomIssue && (
          <button
            type="button"
            onClick={onResetDefaultIssue}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium border border-stone-300 dark:border-stone-700 bg-white dark:bg-[#1A1815] text-stone-800 dark:text-stone-200 hover:bg-stone-100 dark:hover:bg-stone-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Varsayılan Sayı 01’e Dön
          </button>
        )}
      </div>

      {/* Annual 4-Issue Plan */}
      <div className="space-y-4">
        <h3 className="text-xl font-editorial font-semibold text-stone-900 dark:text-stone-100">
          Yıllık 4 Sayılık (3 Aylık) Yayın Takvimi ve Sayfa Mimarisi
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {ANNUAL_PUBLICATION_SCHEDULE.map((item) => (
            <div
              key={item.issue}
              className={`p-5 border transition-colors ${
                item.status === 'Yayında'
                  ? 'border-[#9A3412] bg-[#FCFBF8] dark:bg-[#1E1A16]'
                  : 'border-stone-200 dark:border-stone-800 bg-white/60 dark:bg-[#161412]'
              }`}
            >
              <div className="flex items-center justify-between text-xs">
                <span className="font-mono-tabular font-semibold text-[#9A3412] dark:text-[#E07A4B]">
                  {item.issue}
                </span>
                <span
                  className={
                    item.status === 'Yayında'
                      ? 'font-semibold text-emerald-700 dark:text-emerald-400'
                      : 'text-stone-500 dark:text-stone-400'
                  }
                >
                  {item.status}
                </span>
              </div>
              <h4 className="mt-2 font-editorial text-lg font-semibold text-stone-900 dark:text-stone-100">
                {item.period}
              </h4>
              <p className="text-xs text-stone-500 dark:text-stone-400 mt-0.5">{item.months}</p>
              <p className="text-xs text-stone-600 dark:text-stone-300 mt-3 leading-relaxed">
                {item.focus}
              </p>
              <p className="mt-3 pt-2 border-t border-stone-200 dark:border-stone-800 text-[11px] font-mono-tabular text-stone-500 dark:text-stone-400">
                Kapaklar + Önsöz + İçindekiler hariç {item.targetPages} sayfa
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Agent Role Distribution & Dual-Approval Architecture */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
          <h3 className="text-xl font-editorial font-semibold text-stone-900 dark:text-stone-100">
            Ajan Görev Dağılımı, Veri Toplama ve Çift Onay Mimarisi
          </h3>
          <span className="text-xs text-stone-500 dark:text-stone-400">
            Dönem Kapsamı: Eylül · Ekim · Kasım · Aralık
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-5 border border-stone-200 dark:border-stone-800 bg-[#FCFBF8] dark:bg-[#1A1815] flex flex-col justify-between gap-3">
            <div>
              <div className="flex items-center justify-between text-xs">
                <span className="font-mono-tabular font-semibold text-[#9A3412] dark:text-[#E07A4B]">
                  01 · Veri Toplama
                </span>
                <span className="text-stone-500 dark:text-stone-400">
                  {activeStage === 'scanning'
                    ? 'Taranıyor...'
                    : completedStages.scan
                      ? 'Tamamlandı'
                      : 'Hazır'}
                </span>
              </div>
              <h4 className="mt-2 font-editorial text-lg font-semibold text-stone-900 dark:text-stone-100">
                Opus Tarama Ajanı
              </h4>
              <p className="mt-2 text-xs text-stone-600 dark:text-stone-300 leading-relaxed">
                Erzincan İl/İlçe MEB ve okul sitelerini (*.meb.gov.tr) Eylül–Aralık dönemi için tarar; başlık, okul, tarih, özet ve görsel linklerini toplar.
              </p>
            </div>
            <p className="pt-2 border-t border-stone-200 dark:border-stone-800 text-[11px] text-stone-500 dark:text-stone-400">
              Çıktı: Ham aday etkinlik havuzu
            </p>
          </div>

          <div className="p-5 border border-stone-200 dark:border-stone-800 bg-[#FCFBF8] dark:bg-[#1A1815] flex flex-col justify-between gap-3">
            <div>
              <div className="flex items-center justify-between text-xs">
                <span className="font-mono-tabular font-semibold text-[#9A3412] dark:text-[#E07A4B]">
                  02 · Bağımsız Değerlendirici
                </span>
                <span className="text-stone-500 dark:text-stone-400">
                  {activeStage === 'evaluating'
                    ? 'İnceleniyor...'
                    : completedStages.evaluate
                      ? 'Tamamlandı'
                      : 'Bekliyor'}
                </span>
              </div>
              <h4 className="mt-2 font-editorial text-lg font-semibold text-stone-900 dark:text-stone-100">
                Ajan A (Pedagoji & Öğrenci)
              </h4>
              <p className="mt-2 text-xs text-stone-600 dark:text-stone-300 leading-relaxed">
                Doğrudan öğrenci emeği içeren sanatsal, bilimsel, kültürel ve sportif faaliyetleri puanlar; protokol ve makam ziyaretlerini eler.
              </p>
            </div>
            <p className="pt-2 border-t border-stone-200 dark:border-stone-800 text-[11px] text-stone-500 dark:text-stone-400">
              Çıktı: Bağımsız Ajan A oyu ve puanı
            </p>
          </div>

          <div className="p-5 border border-stone-200 dark:border-stone-800 bg-[#FCFBF8] dark:bg-[#1A1815] flex flex-col justify-between gap-3">
            <div>
              <div className="flex items-center justify-between text-xs">
                <span className="font-mono-tabular font-semibold text-[#9A3412] dark:text-[#E07A4B]">
                  03 · Bağımsız Değerlendirici
                </span>
                <span className="text-stone-500 dark:text-stone-400">
                  {activeStage === 'evaluating'
                    ? 'İnceleniyor...'
                    : completedStages.evaluate
                      ? 'Tamamlandı'
                      : 'Bekliyor'}
                </span>
              </div>
              <h4 className="mt-2 font-editorial text-lg font-semibold text-stone-900 dark:text-stone-100">
                Ajan B (Editoryal Kalite)
              </h4>
              <p className="mt-2 text-xs text-stone-600 dark:text-stone-300 leading-relaxed">
                Ajan A’dan bağımsız olarak görsel zenginliği, il/bölge yarışma derecelerini ve dergi sayfa önceliğini değerlendirir.
              </p>
            </div>
            <p className="pt-2 border-t border-stone-200 dark:border-stone-800 text-[11px] text-stone-500 dark:text-stone-400">
              Çıktı: Bağımsız Ajan B oyu ve puanı
            </p>
          </div>

          <div className="p-5 border border-stone-200 dark:border-stone-800 bg-[#FCFBF8] dark:bg-[#1A1815] flex flex-col justify-between gap-3">
            <div>
              <div className="flex items-center justify-between text-xs">
                <span className="font-mono-tabular font-semibold text-[#9A3412] dark:text-[#E07A4B]">
                  04 · Çift Onay & CEO
                </span>
                <span className="text-stone-500 dark:text-stone-400">
                  {activeStage === 'curating'
                    ? 'Diziliyor...'
                    : completedStages.curate
                      ? 'Yayımlandı'
                      : 'Kapı Aktif'}
                </span>
              </div>
              <h4 className="mt-2 font-editorial text-lg font-semibold text-stone-900 dark:text-stone-100">
                Çift Onay Kapısı & Dizgi
              </h4>
              <p className="mt-2 text-xs text-stone-600 dark:text-stone-300 leading-relaxed">
                Yalnızca her iki ajanın da onayladığı etkinlikler seçilir; tek onaylılar elenir. CEO, seçilenleri önem sırasına göre 30 sayfaya yerleştirir.
              </p>
            </div>
            <p className="pt-2 border-t border-stone-200 dark:border-stone-800 text-[11px] text-stone-500 dark:text-stone-400">
              Kural: Ajan A ∧ Ajan B = Onay
            </p>
          </div>
        </div>
      </div>

      {/* Live Multi-Agent Pipeline Controls */}
      <div className="p-6 border border-stone-200 dark:border-stone-800 bg-[#FCFBF8] dark:bg-[#1A1815] space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 border-b border-stone-200 dark:border-stone-800">
          <div>
            <h3 className="text-xl font-editorial font-semibold text-stone-900 dark:text-stone-100">
              Canlı Çoklu Ajan Tarama ve Seçim Hattı
            </h3>
            <p className="text-xs text-stone-600 dark:text-stone-300 mt-1">{scanSummary}</p>
          </div>
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              disabled={activeStage !== 'idle'}
              onClick={handleRunScan}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold bg-stone-900 dark:bg-stone-100 text-white dark:text-stone-900 hover:opacity-90 disabled:opacity-50 transition-opacity whitespace-nowrap cursor-pointer"
            >
              {activeStage === 'scanning' ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <Play className="w-3.5 h-3.5" />
              )}
              1. Opus Taramasını Başlat
            </button>

            <button
              type="button"
              disabled={activeStage !== 'idle' || candidates.length === 0}
              onClick={handleRunDualEvaluation}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold border border-stone-300 dark:border-stone-700 bg-white dark:bg-[#141210] text-stone-900 dark:text-stone-100 hover:border-[#9A3412] disabled:opacity-50 transition-colors whitespace-nowrap cursor-pointer"
            >
              {activeStage === 'evaluating' ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <ShieldCheck className="w-3.5 h-3.5" />
              )}
              2. İki Ajanla Değerlendir
            </button>

            <button
              type="button"
              disabled={activeStage !== 'idle' || dualApprovedCount === 0}
              onClick={handleCurateAndPublish}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold bg-[#9A3412] hover:bg-[#7C2D12] text-white disabled:opacity-50 transition-colors whitespace-nowrap cursor-pointer"
            >
              {activeStage === 'curating' ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <Layers className="w-3.5 h-3.5" />
              )}
              3. CEO Dizgisi & Dergiye İşle ({dualApprovedCount})
            </button>
          </div>
        </div>

        {errorMsg && (
          <div className="p-3 border border-rose-300 dark:border-rose-800 bg-rose-50 dark:bg-rose-950/30 text-rose-800 dark:text-rose-200 text-xs flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        {/* Portal Selection */}
        <div className="space-y-2">
          <p className="text-xs font-medium text-stone-700 dark:text-stone-300">
            Taranacak Erzincan MEB Web Portalları (yalnızca resmî *.meb.gov.tr alan adları):
          </p>
          <div className="flex flex-wrap gap-2">
            {ERZINCAN_MEB_PORTALS.map((portal) => {
              const selected = selectedPortals.includes(portal.url);
              return (
                <button
                  key={portal.id}
                  type="button"
                  onClick={() => togglePortal(portal.url)}
                  className={`px-3 py-1.5 text-xs border transition-colors whitespace-nowrap cursor-pointer ${
                    selected
                      ? 'bg-[#9A3412]/10 border-[#9A3412] text-[#9A3412] dark:text-[#E07A4B] font-medium'
                      : 'border-stone-200 dark:border-stone-800 text-stone-600 dark:text-stone-400 hover:border-stone-400'
                  }`}
                >
                  {portal.name} ({portal.district})
                </button>
              );
            })}
          </div>
        </div>

        {/* Grounded Sources if returned */}
        {groundedSources.length > 0 && (
          <div className="pt-3 border-t border-stone-200 dark:border-stone-800">
            <p className="text-xs font-medium text-stone-700 dark:text-stone-300 mb-2">
              Arama Temellendirme Kaynakları:
            </p>
            <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs">
              {groundedSources.map((src, i) => (
                <a
                  key={i}
                  href={src.uri}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[#9A3412] dark:text-[#E07A4B] hover:underline"
                >
                  {src.title || src.uri}
                  <ExternalLink className="w-3 h-3" />
                </a>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Dual-Agent Audit Matrix */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h3 className="text-xl font-editorial font-semibold text-stone-900 dark:text-stone-100">
            Bağımsız Ajan Karar Matrisi (Çift-Onay Kuralı)
          </h3>
          <div className="flex flex-wrap items-center gap-1 p-1 bg-[#EFECE5] dark:bg-[#1E1C18] border border-stone-200 dark:border-stone-800">
            <button
              type="button"
              onClick={() => setFilterTab('all')}
              className={`px-3 py-1.5 text-xs font-medium cursor-pointer whitespace-nowrap ${
                filterTab === 'all'
                  ? 'bg-white dark:bg-[#2A2722] text-stone-900 dark:text-white shadow-sm'
                  : 'text-stone-600 dark:text-stone-300'
              }`}
            >
              Tümü ({candidates.length})
            </button>
            <button
              type="button"
              onClick={() => setFilterTab('approved')}
              className={`px-3 py-1.5 text-xs font-medium cursor-pointer whitespace-nowrap ${
                filterTab === 'approved'
                  ? 'bg-white dark:bg-[#2A2722] text-stone-900 dark:text-white shadow-sm'
                  : 'text-stone-600 dark:text-stone-300'
              }`}
            >
              Çift Onay ({dualApprovedCount})
            </button>
            <button
              type="button"
              onClick={() => setFilterTab('split')}
              className={`px-3 py-1.5 text-xs font-medium cursor-pointer whitespace-nowrap ${
                filterTab === 'split'
                  ? 'bg-white dark:bg-[#2A2722] text-stone-900 dark:text-white shadow-sm'
                  : 'text-stone-600 dark:text-stone-300'
              }`}
            >
              Tek Onay / Elenen ({splitCount})
            </button>
            <button
              type="button"
              onClick={() => setFilterTab('rejected')}
              className={`px-3 py-1.5 text-xs font-medium cursor-pointer whitespace-nowrap ${
                filterTab === 'rejected'
                  ? 'bg-white dark:bg-[#2A2722] text-stone-900 dark:text-white shadow-sm'
                  : 'text-stone-600 dark:text-stone-300'
              }`}
            >
              Kurumsal Ziyaret / Red ({rejectedCount})
            </button>
          </div>
        </div>

        <div className="overflow-x-auto border border-stone-200 dark:border-stone-800 bg-[#FCFBF8] dark:bg-[#1A1815]">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-stone-200 dark:border-stone-800 text-stone-500 dark:text-stone-400">
                <th className="py-3 px-4 font-medium">Aday Etkinlik & Okul</th>
                <th className="py-3 px-4 font-medium">Ajan A (Pedagoji)</th>
                <th className="py-3 px-4 font-medium">Ajan B (Editoryal)</th>
                <th className="py-3 px-4 font-medium">CEO Nihai Kararı</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-200 dark:divide-stone-800">
              {filteredCandidates.map((c) => (
                <tr key={c.id} className="align-top hover:bg-stone-100/50 dark:hover:bg-stone-800/30">
                  <td className="py-3.5 px-4 max-w-sm">
                    <p className="font-semibold text-stone-900 dark:text-stone-100">{c.title}</p>
                    <p className="text-stone-500 dark:text-stone-400 mt-0.5">
                      {c.schoolName} · {c.district} · {c.publishedDate}
                    </p>
                    <p className="text-stone-600 dark:text-stone-300 mt-1">{c.rawSummary}</p>
                    <a
                      href={c.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1.5 inline-flex items-center gap-1 text-[11px] text-[#9A3412] dark:text-[#E07A4B] hover:underline"
                    >
                      {c.sourceUrl}
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </td>
                  <td className="py-3.5 px-4 max-w-xs">
                    {c.agentA ? (
                      <div className="space-y-1">
                        <div className="flex items-center gap-1.5 font-medium">
                          {c.agentA.approved ? (
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                          ) : (
                            <XCircle className="w-3.5 h-3.5 text-rose-600 shrink-0" />
                          )}
                          <span className="font-mono-tabular">{c.agentA.score}/100</span>
                          <span className="text-stone-400">·</span>
                          <span>{c.agentA.approved ? 'Onayladı' : 'Reddetti'}</span>
                        </div>
                        <p className="text-stone-600 dark:text-stone-300">{c.agentA.reason}</p>
                      </div>
                    ) : (
                      <span className="text-stone-400">Değerlendirme bekliyor</span>
                    )}
                  </td>
                  <td className="py-3.5 px-4 max-w-xs">
                    {c.agentB ? (
                      <div className="space-y-1">
                        <div className="flex items-center gap-1.5 font-medium">
                          {c.agentB.approved ? (
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                          ) : (
                            <XCircle className="w-3.5 h-3.5 text-rose-600 shrink-0" />
                          )}
                          <span className="font-mono-tabular">{c.agentB.score}/100</span>
                          <span className="text-stone-400">·</span>
                          <span>{c.agentB.approved ? 'Onayladı' : 'Reddetti'}</span>
                        </div>
                        <p className="text-stone-600 dark:text-stone-300">{c.agentB.reason}</p>
                      </div>
                    ) : (
                      <span className="text-stone-400">Değerlendirme bekliyor</span>
                    )}
                  </td>
                  <td className="py-3.5 px-4 whitespace-nowrap">
                    {c.consensus === 'approved' && (
                      <span className="font-semibold text-emerald-700 dark:text-emerald-400">
                        Çift Onay · Dergiye Seçildi
                      </span>
                    )}
                    {c.consensus === 'split' && (
                      <span className="font-semibold text-amber-700 dark:text-amber-400">
                        Tek Onay · Yedek / Elendi
                      </span>
                    )}
                    {c.consensus === 'rejected' && (
                      <span className="font-semibold text-rose-700 dark:text-rose-400">
                        Kapsam Dışı · Reddedildi
                      </span>
                    )}
                    {!c.consensus && <span className="text-stone-400">Beklemede</span>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};
