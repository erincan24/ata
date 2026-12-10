import React, { useEffect, useState } from 'react';
import { INITIAL_MAGAZINE_ISSUE } from './data/initialIssue';
import { MagazineArticle, MagazineIssue } from './types/magazine';
import {
  getFavoriteIds,
  getLikesFromStorage,
  getSavedTheme,
  getStoredCustomIssue,
  saveCustomIssue,
  saveFavoriteIds,
  saveLikesToStorage,
  saveThemePreference,
} from './utils/persistence';
import { FlipbookReader } from './components/FlipbookReader';
import { TableOfContentsView } from './components/TableOfContentsView';
import { FavoritesView } from './components/FavoritesView';
import { WorkflowStudio } from './components/WorkflowStudio';
import { SocialShareModal } from './components/SocialShareModal';

type ActiveView = 'reader' | 'toc' | 'workflow' | 'favorites';

export default function App() {
  const [activeView, setActiveView] = useState<ActiveView>('reader');
  const [theme, setTheme] = useState<'light' | 'dark'>(() => getSavedTheme());
  const [favoriteIds, setFavoriteIds] = useState<string[]>(() => getFavoriteIds());
  const [likesMap, setLikesMap] = useState<Record<string, boolean>>(() => getLikesFromStorage());
  const [customIssue, setCustomIssue] = useState<MagazineIssue | null>(() => getStoredCustomIssue());
  const [currentPageIndex, setCurrentPageIndex] = useState<number>(() => {
    if (typeof window !== 'undefined') {
      const match = /^#sayfa-(\d+)$/.exec(window.location.hash);
      if (match) {
        const p = Number(match[1]);
        if (p >= 1 && p <= 30) return p + 2;
      }
    }
    return 0;
  });
  const [instagramArticle, setInstagramArticle] = useState<MagazineArticle | null>(null);

  const activeIssue: MagazineIssue = customIssue
    ? {
        ...customIssue,
        title: INITIAL_MAGAZINE_ISSUE.title,
        subtitle: INITIAL_MAGAZINE_ISSUE.subtitle,
        coverImageUrl: INITIAL_MAGAZINE_ISSUE.coverImageUrl,
      }
    : INITIAL_MAGAZINE_ISSUE;

  // Sync `.dark` class on `<html>` for Tailwind v4 `@custom-variant dark`
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    saveThemePreference(theme);
  }, [theme]);

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  const handleToggleFavorite = (articleId: string) => {
    setFavoriteIds((prev) => {
      const exists = prev.includes(articleId);
      const next = exists ? prev.filter((id) => id !== articleId) : [...prev, articleId];
      saveFavoriteIds(next);
      return next;
    });
  };

  const handleToggleLike = (articleId: string) => {
    setLikesMap((prev) => {
      const next = { ...prev, [articleId]: !prev[articleId] };
      saveLikesToStorage(next);
      return next;
    });
  };

  const handleOpenArticlePage = (pageNumber: number) => {
    setCurrentPageIndex(pageNumber + 2);
    setActiveView('reader');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePublishCuratedArticles = (newArticles: MagazineArticle[]) => {
    // Merge newly approved & curated articles at top priority, keeping exact 30-page length
    const remainingCount = Math.max(0, 30 - newArticles.length);
    const filler = INITIAL_MAGAZINE_ISSUE.articles
      .slice(0, remainingCount)
      .map((item, idx) => ({
        ...item,
        pageNumber: newArticles.length + idx + 1,
        priorityTier: (newArticles.length + idx + 1 <= 10
          ? 1
          : newArticles.length + idx + 1 <= 20
            ? 2
            : 3) as 1 | 2 | 3,
      }));

    const combined: MagazineArticle[] = [
      ...newArticles.map((a, idx) => ({
        ...a,
        pageNumber: idx + 1,
        priorityTier: 1 as const,
      })),
      ...filler,
    ].slice(0, 30);

    const updatedIssue: MagazineIssue = {
      ...INITIAL_MAGAZINE_ISSUE,
      articles: combined,
    };

    setCustomIssue(updatedIssue);
    saveCustomIssue(updatedIssue);
    setCurrentPageIndex(3);
    setActiveView('reader');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleResetDefaultIssue = () => {
    setCustomIssue(null);
    saveCustomIssue(null);
    setCurrentPageIndex(0);
    setActiveView('reader');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F4EE] dark:bg-[#12110F] text-[#1C1917] dark:text-[#F2EFE9] transition-colors duration-200">
      {/* Strict 3-Zone Top Bar Contract */}
      <header className="border-b border-stone-200 dark:border-stone-800 bg-[#FCFBF8]/95 dark:bg-[#161412]/95 sticky top-0 z-30 backdrop-blur-sm">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Wordmark */}
          <button
            type="button"
            onClick={() => setActiveView('reader')}
            className="font-editorial text-lg sm:text-xl font-bold tracking-tight text-stone-900 dark:text-stone-50 whitespace-nowrap shrink-0 cursor-pointer"
          >
            Erzincan Eğitim Dergisi
          </button>

          {/* Zone 2: 4 Clean Single-Line Nav Links */}
          <nav
            aria-label="Ana gezinme"
            className="hidden md:flex items-center gap-6 text-sm font-medium text-stone-600 dark:text-stone-300"
          >
            <button
              type="button"
              onClick={() => setActiveView('reader')}
              className={`py-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                activeView === 'reader'
                  ? 'text-stone-900 dark:text-white underline underline-offset-8 decoration-[#9A3412] decoration-2'
                  : 'hover:text-stone-900 dark:hover:text-white'
              }`}
            >
              Dergiyi Oku
            </button>
            <button
              type="button"
              onClick={() => setActiveView('toc')}
              className={`py-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                activeView === 'toc'
                  ? 'text-stone-900 dark:text-white underline underline-offset-8 decoration-[#9A3412] decoration-2'
                  : 'hover:text-stone-900 dark:hover:text-white'
              }`}
            >
              İçindekiler
            </button>
            <button
              type="button"
              onClick={() => setActiveView('workflow')}
              className={`py-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                activeView === 'workflow'
                  ? 'text-stone-900 dark:text-white underline underline-offset-8 decoration-[#9A3412] decoration-2'
                  : 'hover:text-stone-900 dark:hover:text-white'
              }`}
            >
              Editoryal Akış
            </button>
            <button
              type="button"
              onClick={() => setActiveView('favorites')}
              className={`py-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                activeView === 'favorites'
                  ? 'text-stone-900 dark:text-white underline underline-offset-8 decoration-[#9A3412] decoration-2'
                  : 'hover:text-stone-900 dark:hover:text-white'
              }`}
            >
              Favorilerim ({favoriteIds.length})
            </button>
          </nav>

          {/* Zone 3: 1 Primary Action */}
          <div className="shrink-0">
            <button
              type="button"
              onClick={() => setActiveView(activeView === 'workflow' ? 'reader' : 'workflow')}
              className="px-4 py-2 text-xs font-semibold bg-[#9A3412] hover:bg-[#7C2D12] text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {activeView === 'workflow' ? 'Dergiye Dön' : 'Ajan İş Akışı'}
            </button>
          </div>
        </div>

        {/* Mobile Compact Nav Row */}
        <div className="flex md:hidden items-center justify-around border-t border-stone-200 dark:border-stone-800 px-2 py-2 text-xs font-medium text-stone-600 dark:text-stone-300">
          <button
            type="button"
            onClick={() => setActiveView('reader')}
            className={`px-2 py-1 whitespace-nowrap ${activeView === 'reader' ? 'text-[#9A3412] font-semibold' : ''}`}
          >
            Dergi
          </button>
          <button
            type="button"
            onClick={() => setActiveView('toc')}
            className={`px-2 py-1 whitespace-nowrap ${activeView === 'toc' ? 'text-[#9A3412] font-semibold' : ''}`}
          >
            İçindekiler
          </button>
          <button
            type="button"
            onClick={() => setActiveView('workflow')}
            className={`px-2 py-1 whitespace-nowrap ${activeView === 'workflow' ? 'text-[#9A3412] font-semibold' : ''}`}
          >
            İş Akışı
          </button>
          <button
            type="button"
            onClick={() => setActiveView('favorites')}
            className={`px-2 py-1 whitespace-nowrap ${activeView === 'favorites' ? 'text-[#9A3412] font-semibold' : ''}`}
          >
            Favoriler ({favoriteIds.length})
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 w-full max-w-[1320px] mx-auto px-4 sm:px-8 py-6 sm:py-8">
        {activeView === 'reader' && (
          <FlipbookReader
            issue={activeIssue}
            currentPageIndex={currentPageIndex}
            onChangePageIndex={setCurrentPageIndex}
            theme={theme}
            onToggleTheme={handleToggleTheme}
            favoriteIds={favoriteIds}
            likesMap={likesMap}
            onToggleFavorite={handleToggleFavorite}
            onToggleLike={handleToggleLike}
            onOpenInstagramShare={setInstagramArticle}
          />
        )}

        {activeView === 'toc' && (
          <TableOfContentsView
            issue={activeIssue}
            favoriteIds={favoriteIds}
            likesMap={likesMap}
            onOpenArticlePage={handleOpenArticlePage}
            onToggleFavorite={handleToggleFavorite}
          />
        )}

        {activeView === 'workflow' && (
          <WorkflowStudio
            currentIssue={activeIssue}
            isCustomIssue={Boolean(customIssue)}
            onPublishCuratedArticles={handlePublishCuratedArticles}
            onResetDefaultIssue={handleResetDefaultIssue}
          />
        )}

        {activeView === 'favorites' && (
          <FavoritesView
            issue={activeIssue}
            favoriteIds={favoriteIds}
            likesMap={likesMap}
            onOpenArticlePage={handleOpenArticlePage}
            onToggleFavorite={handleToggleFavorite}
            onToggleLike={handleToggleLike}
          />
        )}
      </main>

      {/* Clean Institutional Footer */}
      <footer className="border-t border-stone-200 dark:border-stone-800 bg-[#EFECE5]/60 dark:bg-[#161412] py-6 px-4 sm:px-8 text-xs text-stone-500 dark:text-stone-400">
        <div className="max-w-[1320px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>
            Erzincan İl Millî Eğitim Müdürlüğü Okulları · {activeIssue.issueNumber} ({activeIssue.periodLabel})
          </p>
          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => setActiveView('toc')}
              className="hover:text-stone-900 dark:hover:text-stone-100 transition-colors cursor-pointer"
            >
              30 Sayfalık Dizin
            </button>
            <button
              type="button"
              onClick={() => setActiveView('workflow')}
              className="hover:text-stone-900 dark:hover:text-stone-100 transition-colors cursor-pointer"
            >
              Yayın Planı & Ajanlar
            </button>
            <a
              href="https://erzincan.meb.gov.tr"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-stone-900 dark:hover:text-stone-100 transition-colors"
            >
              erzincan.meb.gov.tr
            </a>
          </div>
        </div>
      </footer>

      {/* Instagram Share Modal */}
      <SocialShareModal
        article={instagramArticle}
        onClose={() => setInstagramArticle(null)}
      />
    </div>
  );
}
