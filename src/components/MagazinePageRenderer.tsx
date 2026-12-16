import React, { useState } from 'react';
import {
  Bookmark,
  BookOpen,
  ExternalLink,
  Heart,
  Instagram,
  Share2,
} from 'lucide-react';
import { EventCategory, MagazineArticle, MagazineIssue } from '../types/magazine';
import { EditorialPlate } from './EditorialPlate';
import { FontScaleLevel, getBaseLikeCount } from '../utils/persistence';

export type MagazinePageSlot =
  | { kind: 'cover'; pageIndex: number }
  | { kind: 'foreword'; pageIndex: number }
  | { kind: 'toc'; pageIndex: number }
  | { kind: 'article'; pageIndex: number; article: MagazineArticle }
  | { kind: 'back-cover'; pageIndex: number };

interface MagazinePageRendererProps {
  slot: MagazinePageSlot;
  issue: MagazineIssue;
  side: 'left' | 'right' | 'single';
  fontScale: FontScaleLevel;
  favoriteIds: string[];
  likesMap: Record<string, boolean>;
  onToggleFavorite: (articleId: string) => void;
  onToggleLike: (articleId: string) => void;
  onJumpToIndex: (pageIndex: number) => void;
  onOpenInstagramShare: (article: MagazineArticle) => void;
  pdfMode?: boolean;
}

interface CategoryTheme {
  topBar: string;
  pageBg: string;
  accentText: string;
  dropCap: string;
  quoteBox: string;
  dot: string;
  actionActive: string;
}

const CATEGORY_THEMES: Record<EventCategory, CategoryTheme> = {
  'Bilim ve Teknoloji': {
    topBar: 'bg-gradient-to-r from-sky-600 via-blue-600 to-cyan-500',
    pageBg: 'bg-gradient-to-b from-sky-50/80 via-[#FCFBF8] to-cyan-50/45 dark:from-sky-950/35 dark:via-[#161920] dark:to-cyan-950/20',
    accentText: 'text-sky-700 dark:text-sky-300',
    dropCap: 'first-letter:text-sky-700 dark:first-letter:text-sky-300',
    quoteBox: 'bg-sky-50/90 dark:bg-sky-950/40 border-sky-200 dark:border-sky-800/70',
    dot: 'bg-sky-500',
    actionActive: 'bg-sky-700 text-white border-sky-700',
  },
  'Sanat ve Tasarım': {
    topBar: 'bg-gradient-to-r from-rose-500 via-orange-500 to-amber-500',
    pageBg: 'bg-gradient-to-b from-rose-50/75 via-[#FCFBF8] to-amber-50/45 dark:from-rose-950/35 dark:via-[#1A1618] dark:to-amber-950/20',
    accentText: 'text-rose-700 dark:text-rose-300',
    dropCap: 'first-letter:text-rose-700 dark:first-letter:text-rose-300',
    quoteBox: 'bg-rose-50/90 dark:bg-rose-950/40 border-rose-200 dark:border-rose-800/70',
    dot: 'bg-rose-500',
    actionActive: 'bg-rose-700 text-white border-rose-700',
  },
  'Kültür ve Edebiyat': {
    topBar: 'bg-gradient-to-r from-indigo-600 via-violet-500 to-amber-500',
    pageBg: 'bg-gradient-to-b from-indigo-50/75 via-[#FCFBF8] to-amber-50/40 dark:from-indigo-950/35 dark:via-[#17161E] dark:to-amber-950/20',
    accentText: 'text-indigo-700 dark:text-indigo-300',
    dropCap: 'first-letter:text-indigo-700 dark:first-letter:text-indigo-300',
    quoteBox: 'bg-indigo-50/90 dark:bg-indigo-950/40 border-indigo-200 dark:border-indigo-800/70',
    dot: 'bg-indigo-500',
    actionActive: 'bg-indigo-700 text-white border-indigo-700',
  },
  'Spor ve Başarı': {
    topBar: 'bg-gradient-to-r from-emerald-600 via-teal-500 to-lime-500',
    pageBg: 'bg-gradient-to-b from-emerald-50/75 via-[#FCFBF8] to-teal-50/45 dark:from-emerald-950/35 dark:via-[#151B19] dark:to-teal-950/20',
    accentText: 'text-emerald-700 dark:text-emerald-300',
    dropCap: 'first-letter:text-emerald-700 dark:first-letter:text-emerald-300',
    quoteBox: 'bg-emerald-50/90 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-800/70',
    dot: 'bg-emerald-500',
    actionActive: 'bg-emerald-700 text-white border-emerald-700',
  },
  'Sosyal Sorumluluk': {
    topBar: 'bg-gradient-to-r from-amber-500 via-orange-500 to-rose-500',
    pageBg: 'bg-gradient-to-b from-amber-50/80 via-[#FCFBF8] to-orange-50/45 dark:from-amber-950/35 dark:via-[#1B1815] dark:to-orange-950/20',
    accentText: 'text-amber-800 dark:text-amber-300',
    dropCap: 'first-letter:text-amber-700 dark:first-letter:text-amber-300',
    quoteBox: 'bg-amber-50/90 dark:bg-amber-950/40 border-amber-200 dark:border-amber-800/70',
    dot: 'bg-amber-500',
    actionActive: 'bg-amber-700 text-white border-amber-700',
  },
  'Doğa ve Çevre': {
    topBar: 'bg-gradient-to-r from-teal-600 via-emerald-500 to-sky-500',
    pageBg: 'bg-gradient-to-b from-teal-50/80 via-[#FCFBF8] to-emerald-50/45 dark:from-teal-950/35 dark:via-[#141B19] dark:to-emerald-950/20',
    accentText: 'text-teal-700 dark:text-teal-300',
    dropCap: 'first-letter:text-teal-700 dark:first-letter:text-teal-300',
    quoteBox: 'bg-teal-50/90 dark:bg-teal-950/40 border-teal-200 dark:border-teal-800/70',
    dot: 'bg-teal-500',
    actionActive: 'bg-teal-700 text-white border-teal-700',
  },
};

const BODY_SCALE_CLASSES: Record<FontScaleLevel, string> = {
  0: 'text-xs leading-relaxed',
  1: 'text-[13px] sm:text-sm leading-relaxed',
  2: 'text-[15px] sm:text-base leading-relaxed',
  3: 'text-base sm:text-[17px] leading-loose',
};

const TITLE_SCALE_CLASSES: Record<FontScaleLevel, string> = {
  0: 'text-lg sm:text-xl',
  1: 'text-xl sm:text-2xl',
  2: 'text-2xl sm:text-[26px]',
  3: 'text-2xl sm:text-[28px]',
};

const QUOTE_SCALE_CLASSES: Record<FontScaleLevel, string> = {
  0: 'text-xs sm:text-sm',
  1: 'text-sm',
  2: 'text-base',
  3: 'text-base sm:text-lg',
};

export const MagazinePageRenderer: React.FC<MagazinePageRendererProps> = ({
  slot,
  issue,
  side,
  fontScale,
  favoriteIds,
  likesMap,
  onToggleFavorite,
  onToggleLike,
  onJumpToIndex,
  onOpenInstagramShare,
  pdfMode = false,
}) => {
  const [coverFailed, setCoverFailed] = useState(false);

  const gutterClass =
    pdfMode
      ? ''
      : side === 'left'
        ? 'book-gutter-left'
        : side === 'right'
          ? 'book-gutter-right'
          : '';

  const pageHeightClass = pdfMode
    ? 'h-[820px] min-h-[820px]'
    : 'h-full min-h-[620px] lg:min-h-[700px]';

  if (slot.kind === 'cover') {
    return (
      <div
        className={`relative ${pdfMode ? 'h-[820px] min-h-[820px]' : 'h-full min-h-[620px] lg:min-h-[720px]'} flex flex-col justify-between overflow-hidden bg-[#DFF2FE] text-[#0F172A] border border-stone-300 dark:border-stone-800 ${gutterClass}`}
      >
        {!coverFailed && (
          <img
            src={issue.coverImageUrl}
            alt={issue.title}
            referrerPolicy="no-referrer"
            onError={() => setCoverFailed(true)}
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
        )}
        <div className="absolute inset-x-0 top-0 h-44 bg-gradient-to-b from-white/95 via-white/80 to-transparent" />

        <div className="relative z-10 px-6 pt-5 pb-2 sm:px-8 sm:pt-6">
          <div className="flex items-center justify-between gap-4 border-b border-slate-900/15 pb-2 text-[11px] tracking-widest uppercase text-slate-700 font-semibold">
            <span>T.C. Erzincan İl Millî Eğitim Müdürlüğü</span>
            <span className="font-mono-tabular text-[#9A3412]">{issue.issueNumber}</span>
          </div>
          <div className="mt-2.5 flex flex-wrap items-baseline justify-between gap-2">
            <h1 className="text-2xl sm:text-3xl font-editorial font-bold leading-tight text-[#0F172A] [text-wrap:balance]">
              {issue.title}
            </h1>
            <span className="text-[11px] tracking-wider uppercase text-[#0F766E] font-semibold">
              {issue.periodLabel}
            </span>
          </div>
          <p className="mt-1 text-xs text-slate-700 max-w-md font-medium">
            {issue.subtitle}
          </p>
        </div>

        <div className="relative z-10 mx-4 mb-4 sm:mx-6 sm:mb-5 px-4 py-3 bg-white/90 backdrop-blur-sm border border-white/90 shadow-md flex flex-wrap items-center justify-between gap-3">
          <div className="text-[11px] text-slate-700">
            <span className="font-semibold text-slate-900">
              30 Sayfa Öğrenci Etkinliği
            </span>
            <span className="mx-1.5 text-slate-400">·</span>
            <span>Bilim, Sanat, Kültür ve Doğa Sporları</span>
          </div>
          {!pdfMode && (
            <button
              type="button"
              onClick={() => onJumpToIndex(1)}
              className="inline-flex items-center gap-2 px-4 py-2 bg-[#0F766E] hover:bg-[#115E59] text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <BookOpen className="w-3.5 h-3.5" />
              Sayfaları Çevir
            </button>
          )}
        </div>
      </div>
    );
  }

  if (slot.kind === 'foreword') {
    return (
      <div
        className={`relative ${pageHeightClass} flex flex-col justify-between bg-gradient-to-b from-teal-50/75 via-[#FCFBF8] to-amber-50/60 dark:from-teal-950/35 dark:via-[#181B1D] dark:to-amber-950/20 text-[#1C1917] dark:text-[#F2EFE9] border border-stone-200 dark:border-stone-800 ${gutterClass}`}
      >
        <div className="h-1.5 w-full bg-gradient-to-r from-teal-600 via-sky-500 to-amber-500" />
        <div className="flex-1 flex flex-col justify-between p-7 sm:p-9">
          <div>
            <div className="flex items-center justify-between text-xs tracking-widest uppercase text-teal-800 dark:text-teal-300 border-b border-teal-200/70 dark:border-teal-800/50 pb-3 font-medium">
              <span>Sunuş ve Önsöz</span>
              <span className="font-mono-tabular">Roma I</span>
            </div>

            <p className="mt-5 text-xs uppercase tracking-widest text-[#9A3412] dark:text-[#E07A4B] font-semibold">
              {issue.foreword.directorTitle}
            </p>
            <h2 className="mt-2 text-2xl sm:text-3xl font-editorial font-semibold leading-snug text-slate-900 dark:text-stone-50 [text-wrap:balance]">
              {issue.foreword.heading}
            </h2>

            <div className={`mt-5 space-y-3.5 text-stone-700 dark:text-stone-300 ${BODY_SCALE_CLASSES[fontScale]}`}>
              {issue.foreword.paragraphs.map((p, idx) => (
                <p
                  key={idx}
                  className={
                    idx === 1
                      ? 'first-letter:text-4xl first-letter:font-editorial first-letter:font-bold first-letter:float-left first-letter:mr-2.5 first-letter:leading-none first-letter:text-teal-700 dark:first-letter:text-teal-300'
                      : ''
                  }
                >
                  {p}
                </p>
              ))}
            </div>

            <blockquote className="my-6 px-4 py-4 bg-gradient-to-r from-teal-50/90 via-amber-50/70 to-sky-50/90 dark:from-teal-950/40 dark:via-stone-900 dark:to-amber-950/30 border-y border-teal-200 dark:border-teal-800/60 text-center font-editorial italic text-base sm:text-lg text-slate-800 dark:text-stone-200">
              {issue.foreword.quote}
            </blockquote>
          </div>

          <div className="pt-4 border-t border-teal-200/70 dark:border-stone-800 flex items-center justify-between text-xs text-stone-600 dark:text-stone-400">
            <div>
              <p className="font-semibold text-slate-900 dark:text-stone-100">
                {issue.foreword.directorName}
              </p>
              <p>{issue.periodLabel}</p>
            </div>
            {!pdfMode && (
              <button
                type="button"
                onClick={() => onJumpToIndex(2)}
                className="px-3 py-1.5 bg-teal-700 hover:bg-teal-800 text-white text-xs font-medium transition-colors whitespace-nowrap cursor-pointer"
              >
                İçindekilere Geç
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  if (slot.kind === 'toc') {
    const tier1 = issue.articles.filter((a) => a.pageNumber <= 10);
    const tier2 = issue.articles.filter((a) => a.pageNumber > 10 && a.pageNumber <= 20);
    const tier3 = issue.articles.filter((a) => a.pageNumber > 20);

    const renderGroup = (label: string, headingColor: string, items: MagazineArticle[]) => (
      <div key={label} className="space-y-1">
        <h3 className={`text-[11px] uppercase tracking-widest font-semibold pb-1 border-b border-stone-200 dark:border-stone-800 ${headingColor}`}>
          {label}
        </h3>
        <div className="divide-y divide-stone-200/70 dark:divide-stone-800/70">
          {items.map((item) => {
            const theme = CATEGORY_THEMES[item.category];
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onJumpToIndex(item.pageNumber + 2)}
                className={`w-full ${pdfMode ? 'py-0.5 px-1' : 'py-1.5 px-1.5'} flex items-center justify-between gap-2 text-left hover:bg-white/80 dark:hover:bg-stone-800/60 transition-colors cursor-pointer group`}
              >
                <span className="flex items-center gap-2 min-w-0">
                  <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${theme.dot}`} />
                  <span className={`${pdfMode ? 'text-[10.5px] leading-tight' : 'text-xs'} text-stone-800 dark:text-stone-200 group-hover:text-sky-700 dark:group-hover:text-sky-300 truncate`}>
                    {item.title}
                  </span>
                </span>
                <span className={`${pdfMode ? 'text-[10px]' : 'text-[11px]'} font-mono-tabular shrink-0 font-medium ${theme.accentText}`}>
                  s.{String(item.pageNumber).padStart(2, '0')}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    );

    return (
      <div
        className={`relative ${pageHeightClass} flex flex-col justify-between bg-gradient-to-b from-sky-50/75 via-[#FCFBF8] to-emerald-50/50 dark:from-sky-950/30 dark:via-[#17191C] dark:to-emerald-950/20 text-[#1C1917] dark:text-[#F2EFE9] border border-stone-200 dark:border-stone-800 ${gutterClass}`}
      >
        <div className="h-1.5 w-full bg-gradient-to-r from-sky-600 via-emerald-500 to-amber-500" />
        <div className={`flex-1 flex flex-col justify-between ${pdfMode ? 'p-5' : 'p-6 sm:p-8'}`}>
          <div>
            <div className="flex items-center justify-between text-xs tracking-widest uppercase text-sky-800 dark:text-sky-300 border-b border-sky-200/70 dark:border-stone-800 pb-2 font-medium">
              <span>İçindekiler · 30 Renkli Etkinlik</span>
              <span className="font-mono-tabular">Roma II</span>
            </div>

            <div className={pdfMode ? 'mt-2 space-y-2' : 'mt-3 space-y-3 max-h-[560px] overflow-y-auto pr-1'}>
              {renderGroup('Öncelik I · Manşet ve Bölge/Ulusal Başarılar (s. 01–10)', 'text-rose-700 dark:text-rose-300', tier1)}
              {renderGroup('Öncelik II · Bilim, Sanat ve Sosyal Projeler (s. 11–20)', 'text-sky-700 dark:text-sky-300', tier2)}
              {renderGroup('Öncelik III · İlçelerden ve Okullardan Seçkiler (s. 21–30)', 'text-emerald-700 dark:text-emerald-300', tier3)}
            </div>
          </div>

          <p className="pt-2 border-t border-sky-200/70 dark:border-stone-800 text-[10.5px] text-stone-600 dark:text-stone-400">
            Renk noktaları etkinlik kategorisini gösterir; 30 sayfalık yayın dizini.
          </p>
        </div>
      </div>
    );
  }

  if (slot.kind === 'back-cover') {
    return (
      <div
        className={`relative ${pageHeightClass} flex flex-col justify-between bg-gradient-to-br from-[#0F292E] via-[#172554] to-[#1E1B4B] text-[#F5F2EB] border border-sky-900/60 ${gutterClass}`}
      >
        <div className="h-1.5 w-full bg-gradient-to-r from-amber-400 via-rose-400 to-teal-400" />
        <div className="flex-1 flex flex-col justify-between p-7 sm:p-10">
          <div className="space-y-4">
            <div className="flex items-center justify-between text-xs tracking-widest uppercase text-sky-200 border-b border-white/15 pb-3">
              <span>Arka Kapak ve Künye</span>
              <span className="font-mono-tabular text-amber-300">{issue.issueNumber}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-editorial font-semibold text-white">
              {issue.title}
            </h2>
            <p className="text-sm text-sky-100/85 leading-relaxed max-w-md">
              {issue.backCoverNote}
            </p>
          </div>

          <div className="space-y-4 border-t border-white/15 pt-5 text-xs text-sky-100/90">
            <div className="grid grid-cols-2 gap-4">
              <div className="p-3 bg-white/5 border border-white/10">
                <p className="text-sky-300 uppercase tracking-wider text-[10px]">Yayın Periyodu</p>
                <p className="mt-1 font-medium text-white">Yılda 4 Sayı · 3 Aylık</p>
              </div>
              <div className="p-3 bg-white/5 border border-white/10">
                <p className="text-amber-300 uppercase tracking-wider text-[10px]">Editoryal Süzgeç</p>
                <p className="mt-1 font-medium text-white">Çift Bağımsız Ajan Onayı</p>
              </div>
              <div className="p-3 bg-white/5 border border-white/10">
                <p className="text-emerald-300 uppercase tracking-wider text-[10px]">Kapsam</p>
                <p className="mt-1 font-medium text-white">30 Sayfa Öğrenci Faaliyeti</p>
              </div>
              <div className="p-3 bg-white/5 border border-white/10">
                <p className="text-rose-300 uppercase tracking-wider text-[10px]">Gelecek Sayı</p>
                <p className="mt-1 font-medium text-white">Sayı 02 · Ocak–Mart 2027</p>
              </div>
            </div>

            <div className="pt-3 flex items-center justify-between">
              <span className="text-sky-200/80">erzincan.meb.gov.tr</span>
              {!pdfMode && (
                <button
                  type="button"
                  onClick={() => onJumpToIndex(0)}
                  className="px-4 py-2 bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-semibold transition-colors cursor-pointer"
                >
                  Ön Kapağa Dön
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Standard Content Page (Pages 1..30)
  const { article } = slot;
  const theme = CATEGORY_THEMES[article.category];
  const isFavorited = favoriteIds.includes(article.id);
  const isLiked = Boolean(likesMap[article.id]);
  const likeCount = getBaseLikeCount(article.id, article.pageNumber) + (isLiked ? 1 : 0);

  const pageShareUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}/#sayfa-${article.pageNumber}`
      : 'https://erzincan.meb.gov.tr';

  const twitterHref = `https://twitter.com/intent/tweet?text=${encodeURIComponent(
    `${article.title} — ${article.schoolName} (Erzincan Eğitim Dergisi)`
  )}&url=${encodeURIComponent(pageShareUrl)}`;

  const facebookHref = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
    pageShareUrl
  )}&quote=${encodeURIComponent(article.title)}`;

  return (
    <article
      className={`relative ${pageHeightClass} flex flex-col justify-between ${theme.pageBg} text-[#1C1917] dark:text-[#F2EFE9] border border-stone-200 dark:border-stone-800 ${gutterClass}`}
    >
      <div className={`h-1.5 w-full ${theme.topBar}`} />
      <div className={`flex-1 flex flex-col justify-between ${pdfMode ? 'p-6' : 'p-6 sm:p-8'}`}>
        <div className={pdfMode ? 'space-y-2.5' : 'space-y-3.5'}>
          {/* Top Metadata Line — Zero-Pill Discipline */}
          <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-stone-200/80 dark:border-stone-800 text-[11px] text-stone-600 dark:text-stone-400">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className={`w-2 h-2 rounded-full ${theme.dot}`} />
              <span className={`font-semibold ${theme.accentText}`}>
                {article.category}
              </span>
              <span aria-hidden="true">·</span>
              <span>{article.schoolName}</span>
              <span aria-hidden="true">·</span>
              <span>{article.district}</span>
            </div>
            <span className={`font-mono-tabular shrink-0 font-semibold ${theme.accentText}`}>
              Sayfa {String(article.pageNumber).padStart(2, '0')} / 30
            </span>
          </div>

          {/* Title & Subtitle */}
          <header>
            <h2 className={`${TITLE_SCALE_CLASSES[fontScale]} font-editorial font-semibold leading-tight text-slate-900 dark:text-stone-50 [text-wrap:balance]`}>
              {article.title}
            </h2>
            <p className="mt-1.5 text-xs sm:text-sm text-stone-600 dark:text-stone-300 leading-snug">
              {article.subtitle}
            </p>
          </header>

          {/* Visual Plate */}
          <EditorialPlate
            imageUrl={article.imageUrl}
            alt={article.title}
            motif={article.svgMotif}
            caption={article.figureCaption}
            compact
          />

          {/* Body Copy */}
          <div className={`space-y-2.5 text-stone-700 dark:text-stone-300 ${BODY_SCALE_CLASSES[fontScale]}`}>
            {article.bodyParagraphs.map((para, index) => (
              <p
                key={index}
                className={
                  index === 0
                    ? `first-letter:text-3xl first-letter:font-editorial first-letter:font-bold first-letter:float-left first-letter:mr-2 first-letter:leading-none ${theme.dropCap}`
                    : ''
                }
              >
                {para}
              </p>
            ))}
          </div>

          {/* Pull Quote */}
          <blockquote className={`px-3.5 py-2.5 border-y ${theme.quoteBox} font-editorial italic text-slate-800 dark:text-stone-200 ${QUOTE_SCALE_CLASSES[fontScale]}`}>
            {article.pullQuote}
          </blockquote>

          {/* Highlights + Source */}
          <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-stone-600 dark:text-stone-400">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
              {article.highlights.slice(0, 2).map((h, i) => (
                <span key={i} className="inline-flex items-center gap-1.5">
                  <span className={`w-1.5 h-1.5 rounded-full ${theme.dot}`} />
                  {h}
                </span>
              ))}
            </div>
            <a
              href={article.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-1 font-medium ${theme.accentText} hover:underline shrink-0`}
            >
              {article.eventDate}
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>

        {/* Bottom Interactive Actions or Clean Print Footer */}
        {pdfMode ? (
          <footer className="mt-3 pt-2.5 border-t border-stone-200/80 flex items-center justify-between text-[10.5px] text-stone-500">
            <span>{issue.title} · {issue.issueNumber}</span>
            <span className={`font-mono-tabular font-semibold ${theme.accentText}`}>
              Sayfa {String(article.pageNumber).padStart(2, '0')}
            </span>
          </footer>
        ) : (
          <footer className="mt-4 pt-3 border-t border-stone-200/80 dark:border-stone-800 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => onToggleFavorite(article.id)}
                aria-pressed={isFavorited}
                title="Favorilere Ekle (Yerel Depo)"
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium border transition-colors whitespace-nowrap cursor-pointer ${
                  isFavorited
                    ? theme.actionActive
                    : 'bg-white/70 dark:bg-stone-900/60 border-stone-300 dark:border-stone-700 text-stone-700 dark:text-stone-300 hover:border-stone-400 dark:hover:border-stone-500'
                }`}
              >
                <Bookmark className={`w-3.5 h-3.5 ${isFavorited ? 'fill-current' : ''}`} />
                {isFavorited ? 'Favoride' : 'Favorile'}
              </button>

              <button
                type="button"
                onClick={() => onToggleLike(article.id)}
                aria-pressed={isLiked}
                title="Beğen (Yerel Depoda Saklanır)"
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium border transition-colors whitespace-nowrap cursor-pointer ${
                  isLiked
                    ? 'bg-rose-600 text-white border-rose-600'
                    : 'bg-white/70 dark:bg-stone-900/60 border-stone-300 dark:border-stone-700 text-stone-700 dark:text-stone-300 hover:border-stone-400 dark:hover:border-stone-500'
                }`}
              >
                <Heart className={`w-3.5 h-3.5 ${isLiked ? 'fill-current' : ''}`} />
                <span className="font-mono-tabular">{likeCount}</span>
              </button>
            </div>

            <div className="flex items-center gap-1.5">
              <span className="text-[11px] text-stone-500 dark:text-stone-400 mr-1 inline-flex items-center gap-1">
                <Share2 className="w-3 h-3" />
                Paylaş:
              </span>
              <a
                href={twitterHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Twitter ile paylaş"
                className="px-2.5 py-1.5 text-[11px] font-medium bg-white/70 dark:bg-stone-900/60 border border-stone-300 dark:border-stone-700 text-stone-700 dark:text-stone-200 hover:bg-sky-50 dark:hover:bg-sky-950/40 hover:border-sky-300 transition-colors whitespace-nowrap"
              >
                Twitter
              </a>
              <a
                href={facebookHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook ile paylaş"
                className="px-2.5 py-1.5 text-[11px] font-medium bg-white/70 dark:bg-stone-900/60 border border-stone-300 dark:border-stone-700 text-stone-700 dark:text-stone-200 hover:bg-blue-50 dark:hover:bg-blue-950/40 hover:border-blue-300 transition-colors whitespace-nowrap"
              >
                Facebook
              </a>
              <button
                type="button"
                onClick={() => onOpenInstagramShare(article)}
                aria-label="Instagram ile paylaş"
                className="inline-flex items-center gap-1 px-2.5 py-1.5 text-[11px] font-medium bg-white/70 dark:bg-stone-900/60 border border-stone-300 dark:border-stone-700 text-stone-700 dark:text-stone-200 hover:bg-rose-50 dark:hover:bg-rose-950/40 hover:border-rose-300 transition-colors whitespace-nowrap cursor-pointer"
              >
                <Instagram className="w-3 h-3" />
                Instagram
              </button>
            </div>
          </footer>
        )}
      </div>
    </article>
  );
};
