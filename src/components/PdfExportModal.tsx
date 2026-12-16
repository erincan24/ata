import React, { useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { toJpeg } from 'html-to-image';
import { jsPDF } from 'jspdf';
import { CheckCircle2, Download, FileText, Loader2, X } from 'lucide-react';
import { MagazineIssue } from '../types/magazine';
import { MagazinePageRenderer, MagazinePageSlot } from './MagazinePageRenderer';
import { FontScaleLevel } from '../utils/persistence';

interface PdfExportModalProps {
  isOpen: boolean;
  onClose: () => void;
  issue: MagazineIssue;
  allSlots: MagazinePageSlot[];
  visibleSlots: MagazinePageSlot[];
  fontScale: FontScaleLevel;
}

const noop = () => {};

function nextFrame(): Promise<void> {
  return new Promise((resolve) => {
    requestAnimationFrame(() => requestAnimationFrame(() => resolve()));
  });
}

async function waitForImages(container: HTMLElement): Promise<void> {
  const imgs = Array.from(container.querySelectorAll('img'));
  await Promise.all(
    imgs.map(
      (img) =>
        new Promise<void>((resolve) => {
          if (img.complete) {
            if (typeof img.decode === 'function') {
              img.decode().catch(() => undefined).finally(() => resolve());
            } else {
              resolve();
            }
            return;
          }
          const done = () => resolve();
          img.addEventListener('load', done, { once: true });
          img.addEventListener('error', done, { once: true });
          setTimeout(done, 2500);
        })
    )
  );
}

export const PdfExportModal: React.FC<PdfExportModalProps> = ({
  isOpen,
  onClose,
  issue,
  allSlots,
  visibleSlots,
  fontScale,
}) => {
  const [activeSlot, setActiveSlot] = useState<MagazinePageSlot | null>(null);
  const [exporting, setExporting] = useState(false);
  const [progress, setProgress] = useState<{ current: number; total: number }>({
    current: 0,
    total: 0,
  });
  const [completedMessage, setCompletedMessage] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const stageRef = useRef<HTMLDivElement | null>(null);
  const cancelledRef = useRef(false);

  useEffect(() => {
    if (!isOpen) {
      cancelledRef.current = true;
      setExporting(false);
      setActiveSlot(null);
      setCompletedMessage(null);
      setErrorMsg(null);
    } else {
      cancelledRef.current = false;
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const generatePdfForSlots = async (targetSlots: MagazinePageSlot[], fileSuffix: string) => {
    if (exporting || targetSlots.length === 0) return;

    cancelledRef.current = false;
    setExporting(true);
    setCompletedMessage(null);
    setErrorMsg(null);
    setProgress({ current: 0, total: targetSlots.length });

    try {
      if (document.fonts && document.fonts.ready) {
        await document.fonts.ready;
      }

      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: 'a4',
        compress: true,
      });

      const pageWidth = pdf.internal.pageSize.getWidth();
      const pageHeight = pdf.internal.pageSize.getHeight();

      for (let i = 0; i < targetSlots.length; i++) {
        if (cancelledRef.current) return;

        const slot = targetSlots[i];
        flushSync(() => {
          setActiveSlot(slot);
          setProgress({ current: i + 1, total: targetSlots.length });
        });

        await nextFrame();
        const node = stageRef.current;
        if (!node) throw new Error('PDF oluşturma alanı hazırlanamadı.');

        await waitForImages(node);
        await nextFrame();

        let dataUrl: string;
        try {
          dataUrl = await toJpeg(node, {
            pixelRatio: 1.75,
            quality: 0.88,
            backgroundColor: '#FCFBF8',
            cacheBust: false,
          });
        } catch {
          dataUrl = await toJpeg(node, {
            pixelRatio: 1.75,
            quality: 0.88,
            backgroundColor: '#FCFBF8',
            skipFonts: true,
            cacheBust: false,
          });
        }

        if (i > 0) {
          pdf.addPage();
        }
        pdf.addImage(dataUrl, 'JPEG', 0, 0, pageWidth, pageHeight, undefined, 'FAST');
      }

      if (cancelledRef.current) return;

      const fileName = `erzincan-egitim-dergisi-${fileSuffix}.pdf`;
      pdf.save(fileName);
      setCompletedMessage(
        `${targetSlots.length} sayfalık PDF başarıyla indirildi (${fileName}).`
      );
    } catch (err) {
      setErrorMsg(
        err instanceof Error
          ? `PDF oluşturulurken bir hata oluştu: ${err.message}`
          : 'PDF oluşturulurken beklenmeyen bir hata oluştu.'
      );
    } finally {
      setExporting(false);
      setActiveSlot(null);
    }
  };

  const handleCancel = () => {
    cancelledRef.current = true;
    setExporting(false);
    setActiveSlot(null);
    onClose();
  };

  return (
    <>
      <div
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
        role="dialog"
        aria-modal="true"
        aria-labelledby="pdf-export-title"
      >
        <div className="w-full max-w-lg bg-[#FCFBF8] dark:bg-[#1A1815] border border-stone-300 dark:border-stone-700 shadow-2xl p-6 space-y-5">
          <div className="flex items-start justify-between gap-4 border-b border-stone-200 dark:border-stone-800 pb-4">
            <div className="flex items-center gap-2.5">
              <FileText className="w-5 h-5 text-[#9A3412] dark:text-[#E07A4B]" />
              <div>
                <h3
                  id="pdf-export-title"
                  className="font-editorial text-xl font-semibold text-stone-900 dark:text-stone-100"
                >
                  Dergiyi PDF Olarak İndir
                </h3>
                <p className="text-xs text-stone-500 dark:text-stone-400">
                  {issue.title} · {issue.issueNumber} ({issue.periodLabel})
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={handleCancel}
              aria-label="Kapat"
              className="p-1.5 text-stone-500 hover:text-stone-900 dark:hover:text-white cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-300 leading-relaxed">
            Derginin kapakları, önsözü, içindekiler dizini ve tüm renkli öğrenci etkinlik sayfaları A4 baskı formatında tek bir PDF dosyasına dönüştürülür.
          </p>

          {exporting && (
            <div className="p-4 bg-[#EFECE5] dark:bg-[#141210] border border-stone-300 dark:border-stone-700 space-y-2.5">
              <div className="flex items-center justify-between text-xs font-medium text-stone-800 dark:text-stone-200">
                <span className="inline-flex items-center gap-2">
                  <Loader2 className="w-4 h-4 animate-spin text-[#9A3412] dark:text-[#E07A4B]" />
                  PDF sayfası hazırlanıyor...
                </span>
                <span className="font-mono-tabular">
                  {progress.current} / {progress.total}
                </span>
              </div>
              <div className="w-full h-2 bg-stone-300 dark:bg-stone-800 overflow-hidden">
                <div
                  className="h-full bg-[#0F766E] transition-all duration-200"
                  style={{
                    width: `${
                      progress.total > 0
                        ? Math.round((progress.current / progress.total) * 100)
                        : 0
                    }%`,
                  }}
                />
              </div>
            </div>
          )}

          {completedMessage && (
            <div className="p-3.5 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-xs text-emerald-800 dark:text-emerald-200 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>{completedMessage}</span>
            </div>
          )}

          {errorMsg && (
            <div className="p-3.5 bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 text-xs text-rose-800 dark:text-rose-200">
              {errorMsg}
            </div>
          )}

          <div className="space-y-2.5">
            <button
              type="button"
              disabled={exporting}
              onClick={() => generatePdfForSlots(allSlots, 'tam-sayi-01')}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 bg-[#9A3412] hover:bg-[#7C2D12] disabled:opacity-50 text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer disabled:cursor-not-allowed"
            >
              <Download className="w-4 h-4" />
              Tam Dergi PDF İndir ({allSlots.length} Sayfa)
            </button>

            <button
              type="button"
              disabled={exporting || visibleSlots.length === 0}
              onClick={() =>
                generatePdfForSlots(
                  visibleSlots,
                  `sayfa-${visibleSlots.map((s) => s.pageIndex).join('-')}`
                )
              }
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 border border-stone-300 dark:border-stone-700 bg-white dark:bg-[#141210] hover:bg-stone-100 dark:hover:bg-stone-800 disabled:opacity-50 text-stone-800 dark:text-stone-100 text-xs font-medium transition-colors cursor-pointer disabled:cursor-not-allowed"
            >
              <Download className="w-3.5 h-3.5" />
              Sadece Açık Sayfaları İndir ({visibleSlots.length} Sayfa)
            </button>
          </div>
        </div>
      </div>

      {/* Offscreen A4 Light-Paper Render Surface for Clean Page-by-Page Capture */}
      {activeSlot && (
        <div
          aria-hidden="true"
          className="pdf-light-surface fixed left-[-10000px] top-0 w-[580px] h-[820px] pointer-events-none overflow-hidden bg-[#FCFBF8]"
        >
          <div ref={stageRef} className="w-[580px] h-[820px] bg-[#FCFBF8]">
            <MagazinePageRenderer
              slot={activeSlot}
              issue={issue}
              side="single"
              fontScale={Math.min(fontScale, 1) as FontScaleLevel}
              favoriteIds={[]}
              likesMap={{}}
              onToggleFavorite={noop}
              onToggleLike={noop}
              onJumpToIndex={noop}
              onOpenInstagramShare={noop}
              pdfMode
            />
          </div>
        </div>
      )}
    </>
  );
};
