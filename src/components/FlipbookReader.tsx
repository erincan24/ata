import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Columns2,
  FileDown,
  Maximize2,
  Moon,
  RotateCcw,
  Square,
  Sun,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { MagazineArticle, MagazineIssue } from '../types/magazine';
import { MagazinePageRenderer, MagazinePageSlot } from './MagazinePageRenderer';
import { PdfExportModal } from './PdfExportModal';
import {
  FontScaleLevel,
  getSavedFontScale,
  saveFontScalePreference,
} from '../utils/persistence';

interface FlipbookReaderProps {
  issue: MagazineIssue;
  currentPageIndex: number;
  onChangePageIndex: (idx: number) => void;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  favoriteIds: string[];
  likesMap: Record<string, boolean>;
  onToggleFavorite: (articleId: string) => void;
  onToggleLike: (articleId: string) => void;
  onOpenInstagramShare: (article: MagazineArticle) => void;
}

const FONT_SCALE_LABELS: Record<FontScaleLevel, string> = {
  0: 'Küçük',
  1: 'Normal',
  2: 'Büyük',
  3: 'Geniş',
};

export const FlipbookReader: React.FC<FlipbookReaderProps> = ({
  issue,
  currentPageIndex,
  onChangePageIndex,
  theme,
  onToggleTheme,
  favoriteIds,
  likesMap,
  onToggleFavorite,
  onToggleLike,
  onOpenInstagramShare,
}) => {
  const [spreadMode, setSpreadMode] = useState<'double' | 'single'>('double');
  const [zoomPercent, setZoomPercent] = useState<number>(100);
  const [fontScale, setFontScale] = useState<FontScaleLevel>(() => getSavedFontScale());
  const [flipDirection, setFlipDirection] = useState<1 | -1>(1);
  const [pdfModalOpen, setPdfModalOpen] = useState(false);

  const updateFontScale = (next: FontScaleLevel) => {
    setFontScale(next);
    saveFontScalePreference(next);
  };

  const slots: MagazinePageSlot[] = useMemo(() => {
    const list: MagazinePageSlot[] = [
      { kind: 'cover', pageIndex: 0 },
      { kind: 'foreword', pageIndex: 1 },
      { kind: 'toc', pageIndex: 2 },
      ...issue.articles.map((article, idx) => ({
        kind: 'article' as const,
        pageIndex: idx + 3,
        article,
      })),
      { kind: 'back-cover', pageIndex: issue.articles.length + 3 },
    ];
    return list;
  }, [issue]);

  const totalPages = slots.length;

  // Responsive check: force single page on narrower viewports
  const [isDesktop, setIsDesktop] = useState<boolean>(
    typeof window !== 'undefined' ? window.innerWidth >= 1024 : true
  );

  useEffect(() => {
    const handleResize = () => setIsDesktop(window.innerWidth >= 1024);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const effectiveDouble = isDesktop && spreadMode === 'double';

  // Compute visible left/right slot(s)
  const visibleSlots = useMemo(() => {
    if (!effectiveDouble) {
      return [slots[Math.min(Math.max(currentPageIndex, 0), totalPages - 1)]];
    }
    // In double spread mode: page 0 (Cover) displays alone on the right/center,
    // pairs are [1,2], [3,4], [5,6] ... and last page if odd displays alone.
    if (currentPageIndex === 0) {
      return [slots[0]];
    }
    const leftIdx = currentPageIndex % 2 === 1 ? currentPageIndex : currentPageIndex - 1;
    const rightIdx = leftIdx + 1;
    const pair: MagazinePageSlot[] = [slots[leftIdx]];
    if (rightIdx < totalPages) {
      pair.push(slots[rightIdx]);
    }
    return pair;
  }, [effectiveDouble, currentPageIndex, slots, totalPages]);

  const goPrev = () => {
    setFlipDirection(-1);
    if (!effectiveDouble) {
      onChangePageIndex(Math.max(0, currentPageIndex - 1));
      return;
    }
    if (currentPageIndex <= 1) {
      onChangePageIndex(0);
    } else {
      const leftIdx = currentPageIndex % 2 === 1 ? currentPageIndex : currentPageIndex - 1;
      onChangePageIndex(Math.max(0, leftIdx - 2));
    }
  };

  const goNext = () => {
    setFlipDirection(1);
    if (!effectiveDouble) {
      onChangePageIndex(Math.min(totalPages - 1, currentPageIndex + 1));
      return;
    }
    if (currentPageIndex === 0) {
      onChangePageIndex(1);
    } else {
      const leftIdx = currentPageIndex % 2 === 1 ? currentPageIndex : currentPageIndex - 1;
      const nextIdx = leftIdx + 2;
      if (nextIdx < totalPages) {
        onChangePageIndex(nextIdx);
      }
    }
  };

  const jumpTo = (idx: number) => {
    setFlipDirection(idx >= currentPageIndex ? 1 : -1);
    onChangePageIndex(Math.min(Math.max(idx, 0), totalPages - 1));
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (e.key === 'ArrowRight') goNext();
      if (e.key === 'ArrowLeft') goPrev();
      if (e.key === '+' || e.key === '=') setZoomPercent((z) => Math.min(200, z + 15));
      if (e.key === '-') setZoomPercent((z) => Math.max(70, z - 15));
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  const describeCurrentPage = () => {
    const first = visibleSlots[0];
    if (!first) return '';
    const formatSlot = (s: MagazinePageSlot) => {
      if (s.kind === 'cover') return 'Ön Kapak';
      if (s.kind === 'foreword') return 'Önsöz';
      if (s.kind === 'toc') return 'İçindekiler';
      if (s.kind === 'back-cover') return 'Arka Kapak';
      return `Sayfa ${s.article.pageNumber}`;
    };
    if (visibleSlots.length === 2) {
      return `${formatSlot(visibleSlots[0])} – ${formatSlot(visibleSlots[1])}`;
    }
    return formatSlot(first);
  };

  const canGoPrev = currentPageIndex > 0;
  const canGoNext = effectiveDouble
    ? visibleSlots[visibleSlots.length - 1]?.pageIndex < totalPages - 1
    : currentPageIndex < totalPages - 1;

  return (
    <section aria-label="Çevrilebilir Dijital Dergi Okuyucu" className="space-y-4">
      {/* Reader Utility Toolbar (Separated from Top Header per Top Bar Contract) */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 bg-[#EFECE5] dark:bg-[#1E1C18] border border-stone-200 dark:border-stone-800">
        {/* Quick Jumps */}
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => jumpTo(0)}
            className={`px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
              currentPageIndex === 0
                ? 'bg-white dark:bg-[#2A2722] text-stone-900 dark:text-white shadow-sm'
                : 'text-stone-600 dark:text-stone-300 hover:text-stone-900 dark:hover:text-white'
            }`}
          >
            Ön Kapak
          </button>
          <button
            type="button"
            onClick={() => jumpTo(1)}
            className={`px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
              currentPageIndex === 1
                ? 'bg-white dark:bg-[#2A2722] text-stone-900 dark:text-white shadow-sm'
                : 'text-stone-600 dark:text-stone-300 hover:text-stone-900 dark:hover:text-white'
            }`}
          >
            Önsöz
          </button>
          <button
            type="button"
            onClick={() => jumpTo(2)}
            className={`px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
              currentPageIndex === 2
                ? 'bg-white dark:bg-[#2A2722] text-stone-900 dark:text-white shadow-sm'
                : 'text-stone-600 dark:text-stone-300 hover:text-stone-900 dark:hover:text-white'
            }`}
          >
            İçindekiler
          </button>
          <button
            type="button"
            onClick={() => jumpTo(3)}
            className={`px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
              currentPageIndex >= 3 && currentPageIndex <= 32
                ? 'bg-white dark:bg-[#2A2722] text-stone-900 dark:text-white shadow-sm'
                : 'text-stone-600 dark:text-stone-300 hover:text-stone-900 dark:hover:text-white'
            }`}
          >
            Etkinlikler (1–30)
          </button>
        </div>

        {/* Center Status */}
        <div className="text-xs font-mono-tabular text-stone-600 dark:text-stone-300 flex items-center gap-2">
          <BookOpen className="w-3.5 h-3.5 text-[#9A3412] dark:text-[#E07A4B]" />
          <span>{describeCurrentPage()}</span>
          <span className="text-stone-400">·</span>
          <span>Toplam {totalPages} Sayfa</span>
        </div>

        {/* Font Size, Zoom, Spread Mode & Day/Night Reading Mode */}
        <div className="flex flex-wrap items-center gap-2">
          {/* Font Size Controls (Yazı Büyütme / Küçültme) */}
          <div
            className="inline-flex items-center border border-stone-300 dark:border-stone-700 bg-white/70 dark:bg-[#141210]"
            role="group"
            aria-label="Yazı boyutu"
          >
            <button
              type="button"
              disabled={fontScale === 0}
              onClick={() => updateFontScale(Math.max(0, fontScale - 1) as FontScaleLevel)}
              aria-label="Yazıyı küçült"
              title="Yazıyı Küçült"
              className="px-2.5 py-1.5 text-xs font-semibold text-stone-700 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800 disabled:opacity-40 transition-colors cursor-pointer disabled:cursor-not-allowed"
            >
              A−
            </button>
            <span className="px-2 text-[11px] font-medium text-stone-600 dark:text-stone-300 border-x border-stone-200 dark:border-stone-800 min-w-[54px] text-center">
              {FONT_SCALE_LABELS[fontScale]}
            </span>
            <button
              type="button"
              disabled={fontScale === 3}
              onClick={() => updateFontScale(Math.min(3, fontScale + 1) as FontScaleLevel)}
              aria-label="Yazıyı büyüt"
              title="Yazıyı Büyüt"
              className="px-2.5 py-1.5 text-xs font-semibold text-stone-700 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800 disabled:opacity-40 transition-colors cursor-pointer disabled:cursor-not-allowed"
            >
              A+
            </button>
          </div>

          {/* Zoom Controls */}
          <div className="inline-flex items-center border border-stone-300 dark:border-stone-700 bg-white/70 dark:bg-[#141210]">
            <button
              type="button"
              onClick={() => setZoomPercent((z) => Math.max(70, z - 15))}
              aria-label="Sayfayı küçült"
              title="Sayfayı Küçült"
              className="p-2 text-stone-700 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800 transition-colors cursor-pointer"
            >
              <ZoomOut className="w-3.5 h-3.5" />
            </button>
            <span className="px-2 text-xs font-mono-tabular text-stone-700 dark:text-stone-200 min-w-[46px] text-center">
              %{zoomPercent}
            </span>
            <button
              type="button"
              onClick={() => setZoomPercent((z) => Math.min(200, z + 15))}
              aria-label="Sayfayı büyüt"
              title="Sayfayı Büyüt"
              className="p-2 text-stone-700 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800 transition-colors cursor-pointer"
            >
              <ZoomIn className="w-3.5 h-3.5" />
            </button>
            {zoomPercent !== 100 && (
              <button
                type="button"
                onClick={() => setZoomPercent(100)}
                aria-label="Yakınlaştırmayı sıfırla"
                title="Sıfırla (%100)"
                className="p-2 border-l border-stone-300 dark:border-stone-700 text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-white cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Spread Toggle (Desktop) */}
          {isDesktop && (
            <button
              type="button"
              onClick={() => setSpreadMode((m) => (m === 'double' ? 'single' : 'double'))}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium border border-stone-300 dark:border-stone-700 bg-white/70 dark:bg-[#141210] text-stone-700 dark:text-stone-200 hover:bg-stone-100 dark:hover:bg-stone-800 transition-colors whitespace-nowrap cursor-pointer"
            >
              {spreadMode === 'double' ? (
                <>
                  <Square className="w-3.5 h-3.5" />
                  Tek Sayfa
                </>
              ) : (
                <>
                  <Columns2 className="w-3.5 h-3.5" />
                  Çift Sayfa
                </>
              )}
            </button>
          )}

          {/* Day / Night Reading Mode */}
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label="Gece ve Gündüz Okuma Modunu Değiştir"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium border border-stone-300 dark:border-stone-700 bg-white/70 dark:bg-[#141210] text-stone-800 dark:text-stone-100 hover:bg-stone-100 dark:hover:bg-stone-800 transition-colors whitespace-nowrap cursor-pointer"
          >
            {theme === 'light' ? (
              <>
                <Moon className="w-3.5 h-3.5 text-[#9A3412]" />
                Gece Modu
              </>
            ) : (
              <>
                <Sun className="w-3.5 h-3.5 text-amber-400" />
                Gündüz Modu
              </>
            )}
          </button>

          {/* PDF Export */}
          <button
            type="button"
            onClick={() => setPdfModalOpen(true)}
            aria-label="Dergiyi PDF olarak indir"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold bg-[#0F766E] hover:bg-[#115E59] text-white transition-colors whitespace-nowrap cursor-pointer"
          >
            <FileDown className="w-3.5 h-3.5" />
            PDF İndir
          </button>
        </div>
      </div>

      {/* Centered Sliding Magazine Stage */}
      <div
        className="relative bg-[#EAE5DB] dark:bg-[#0E0D0B] border border-stone-200 dark:border-stone-800 py-6 sm:py-8 px-4 sm:px-14 overflow-x-auto"
        onTouchStart={(e) => {
          const touch = e.changedTouches[0];
          if (touch) {
            (e.currentTarget as HTMLDivElement).dataset.touchStartX = String(touch.clientX);
          }
        }}
        onTouchEnd={(e) => {
          const startX = Number((e.currentTarget as HTMLDivElement).dataset.touchStartX || 'NaN');
          const endX = e.changedTouches[0]?.clientX;
          if (!Number.isNaN(startX) && typeof endX === 'number') {
            const deltaX = endX - startX;
            if (deltaX < -60 && canGoNext) goNext();
            if (deltaX > 60 && canGoPrev) goPrev();
          }
        }}
      >
        {/* Reading Progress Bar */}
        <div className="absolute top-0 left-0 right-0 h-0.5 bg-stone-300/60 dark:bg-stone-800">
          <div
            className="h-full bg-[#9A3412] dark:bg-[#E07A4B] transition-all duration-200"
            style={{ width: `${Math.round(((currentPageIndex + 1) / totalPages) * 100)}%` }}
          />
        </div>

        {/* Middle-Centered Left/Right Slide Arrows */}
        {canGoPrev && (
          <button
            type="button"
            onClick={goPrev}
            aria-label="Önceki Sayfa"
            title="Önceki Sayfaya Kaydır"
            className="flex items-center justify-center w-9 h-14 absolute left-1.5 sm:left-3 top-1/2 -translate-y-1/2 z-20 bg-white/95 dark:bg-[#1E1C18]/95 border border-stone-300 dark:border-stone-700 text-stone-800 dark:text-stone-100 hover:border-[#9A3412] hover:text-[#9A3412] transition-colors cursor-pointer shadow-sm"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
        )}
        {canGoNext && (
          <button
            type="button"
            onClick={goNext}
            aria-label="Sonraki Sayfa"
            title="Sonraki Sayfaya Kaydır"
            className="flex items-center justify-center w-9 h-14 absolute right-1.5 sm:right-3 top-1/2 -translate-y-1/2 z-20 bg-white/95 dark:bg-[#1E1C18]/95 border border-stone-300 dark:border-stone-700 text-stone-800 dark:text-stone-100 hover:border-[#9A3412] hover:text-[#9A3412] transition-colors cursor-pointer shadow-sm"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        )}

        <div className="w-full flex items-center min-h-[640px]">
          {(() => {
            const baseWidth = visibleSlots.length === 2 ? 1120 : 560;
            const scaleFactor = zoomPercent / 100;
            const isDefaultZoom = zoomPercent === 100;

            return (
              <div
                style={
                  isDefaultZoom
                    ? { maxWidth: `${baseWidth}px` }
                    : {
                        width: `${Math.round(baseWidth * scaleFactor)}px`,
                        minHeight: `${Math.round(700 * scaleFactor)}px`,
                      }
                }
                className={`${isDefaultZoom ? 'w-full' : 'shrink-0'} mx-auto relative transition-all duration-200`}
              >
                <div
                  style={
                    isDefaultZoom
                      ? undefined
                      : {
                          width: `${baseWidth}px`,
                          transform: `scale(${scaleFactor})`,
                          transformOrigin: 'top left',
                        }
                  }
                  className="w-full relative transition-transform duration-200 ease-out"
                >
                  <div className="book-spread-shadow grid grid-cols-1 overflow-hidden bg-[#FCFBF8] dark:bg-[#1A1815]">
                    <AnimatePresence initial={false} custom={flipDirection}>
                      <motion.div
                        key={visibleSlots.map((s) => s.pageIndex).join('-')}
                        custom={flipDirection}
                        variants={{
                          enter: (dir: 1 | -1) => ({
                            x: dir > 0 ? '100%' : '-100%',
                            opacity: 0.75,
                          }),
                          center: {
                            x: '0%',
                            opacity: 1,
                          },
                          exit: (dir: 1 | -1) => ({
                            x: dir > 0 ? '-100%' : '100%',
                            opacity: 0.75,
                          }),
                        }}
                        initial="enter"
                        animate="center"
                        exit="exit"
                        transition={{
                          x: { duration: 0.42, ease: [0.22, 1, 0.36, 1] },
                          opacity: { duration: 0.28 },
                        }}
                        className={`col-start-1 row-start-1 w-full grid ${
                          visibleSlots.length === 2 ? 'grid-cols-1 lg:grid-cols-2' : 'grid-cols-1'
                        }`}
                      >
                        {visibleSlots.map((slot, idx) => {
                          const side =
                            visibleSlots.length === 1
                              ? 'single'
                              : idx === 0
                                ? 'left'
                                : 'right';
                          return (
                            <MagazinePageRenderer
                              key={slot.pageIndex}
                              slot={slot}
                              issue={issue}
                              side={side}
                              fontScale={fontScale}
                              favoriteIds={favoriteIds}
                              likesMap={likesMap}
                              onToggleFavorite={onToggleFavorite}
                              onToggleLike={onToggleLike}
                              onJumpToIndex={jumpTo}
                              onOpenInstagramShare={onOpenInstagramShare}
                            />
                          );
                        })}
                      </motion.div>
                    </AnimatePresence>
                  </div>
                </div>
              </div>
            );
          })()}
        </div>
      </div>

      {/* Bottom Flip Controls & Scrubber */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 px-4 py-3 bg-[#EFECE5] dark:bg-[#1E1C18] border border-stone-200 dark:border-stone-800">
        <button
          type="button"
          onClick={goPrev}
          disabled={!canGoPrev}
          className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold border border-stone-300 dark:border-stone-700 bg-white dark:bg-[#141210] text-stone-800 dark:text-stone-100 disabled:opacity-40 hover:bg-stone-100 dark:hover:bg-stone-800 transition-colors whitespace-nowrap cursor-pointer disabled:cursor-not-allowed"
        >
          <ChevronLeft className="w-4 h-4" />
          Önceki Sayfa
        </button>

        <div className="flex-1 w-full max-w-md flex items-center gap-3">
          <span className="text-[11px] font-mono-tabular text-stone-500 dark:text-stone-400 shrink-0">
            0
          </span>
          <input
            type="range"
            min={0}
            max={totalPages - 1}
            value={currentPageIndex}
            onChange={(e) => jumpTo(Number(e.target.value))}
            aria-label="Sayfa seçici"
            className="w-full accent-[#9A3412] cursor-pointer"
          />
          <span className="text-[11px] font-mono-tabular text-stone-500 dark:text-stone-400 shrink-0">
            {totalPages - 1}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setZoomPercent((z) => (z === 100 ? 125 : 100))}
            className="hidden md:inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-stone-600 dark:text-stone-300 hover:text-stone-900 dark:hover:text-white transition-colors whitespace-nowrap cursor-pointer"
          >
            <Maximize2 className="w-3.5 h-3.5" />
            {zoomPercent === 100 ? 'Yakınlaştır' : 'Normal Boyut'}
          </button>
          <button
            type="button"
            onClick={goNext}
            disabled={!canGoNext}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold bg-[#9A3412] hover:bg-[#7C2D12] text-white disabled:opacity-40 transition-colors whitespace-nowrap cursor-pointer disabled:cursor-not-allowed"
          >
            Sonraki Sayfa
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      <PdfExportModal
        isOpen={pdfModalOpen}
        onClose={() => setPdfModalOpen(false)}
        issue={issue}
        allSlots={slots}
        visibleSlots={visibleSlots}
        fontScale={fontScale}
      />
    </section>
  );
};
