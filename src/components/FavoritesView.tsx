import React from 'react';
import { ArrowUpRight, Bookmark, Heart, Trash2 } from 'lucide-react';
import { MagazineIssue } from '../types/magazine';
import { getBaseLikeCount } from '../utils/persistence';

interface FavoritesViewProps {
  issue: MagazineIssue;
  favoriteIds: string[];
  likesMap: Record<string, boolean>;
  onOpenArticlePage: (pageNumber: number) => void;
  onToggleFavorite: (articleId: string) => void;
  onToggleLike: (articleId: string) => void;
}

export const FavoritesView: React.FC<FavoritesViewProps> = ({
  issue,
  favoriteIds,
  likesMap,
  onOpenArticlePage,
  onToggleFavorite,
  onToggleLike,
}) => {
  const favoritedArticles = issue.articles.filter((a) => favoriteIds.includes(a.id));
  const likedArticles = issue.articles.filter((a) => Boolean(likesMap[a.id]));

  return (
    <section className="space-y-10">
      <div className="pb-6 border-b border-stone-200 dark:border-stone-800">
        <p className="text-xs uppercase tracking-widest text-[#9A3412] dark:text-[#E07A4B] font-semibold">
          Kişisel Okuma Arşivi
        </p>
        <h2 className="mt-2 text-3xl sm:text-4xl font-editorial font-semibold text-stone-900 dark:text-stone-50">
          Favorilerim ve Beğendiklerim
        </h2>
        <p className="mt-2 text-sm text-stone-600 dark:text-stone-300 max-w-2xl">
          Favori sayfalarınız ve beğenileriniz tarayıcınızın yerel deposunda (localStorage) güvenle saklanır.
        </p>
      </div>

      {/* LocalStorage Favorites */}
      <div className="space-y-4">
        <div className="flex items-center justify-between border-b border-stone-200 dark:border-stone-800 pb-2">
          <h3 className="text-xl font-editorial font-semibold text-stone-900 dark:text-stone-100">
            Yerel Depoda Saklanan Favori Sayfalar ({favoritedArticles.length})
          </h3>
        </div>

        {favoritedArticles.length === 0 ? (
          <div className="p-8 border border-stone-200 dark:border-stone-800 bg-[#FCFBF8] dark:bg-[#1A1815] text-center space-y-3">
            <p className="font-editorial text-lg text-stone-800 dark:text-stone-200">
              Henüz favori sayfa eklemediniz
            </p>
            <p className="text-xs text-stone-500 dark:text-stone-400">
              Dergiyi okurken beğendiğiniz sayfaların altındaki “Favorile” düğmesine tıklayarak bu listeyi oluşturabilirsiniz.
            </p>
            <button
              type="button"
              onClick={() => onOpenArticlePage(1)}
              className="px-4 py-2 text-xs font-semibold bg-[#9A3412] hover:bg-[#7C2D12] text-white transition-colors cursor-pointer"
            >
              Sayfa 1’den Okumaya Başla
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {favoritedArticles.map((article) => (
              <div
                key={article.id}
                className="p-5 border border-stone-200 dark:border-stone-800 bg-[#FCFBF8] dark:bg-[#1A1815] flex flex-col justify-between gap-4"
              >
                <div>
                  <div className="flex items-center justify-between text-xs text-stone-500 dark:text-stone-400">
                    <span>
                      {article.category} · {article.district}
                    </span>
                    <span className="font-mono-tabular">Sayfa {article.pageNumber}</span>
                  </div>
                  <h4 className="mt-2 font-editorial text-lg font-semibold text-stone-900 dark:text-stone-100">
                    {article.title}
                  </h4>
                  <p className="mt-1 text-xs text-stone-600 dark:text-stone-300">
                    {article.schoolName}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-stone-200 dark:border-stone-800">
                  <button
                    type="button"
                    onClick={() => onToggleFavorite(article.id)}
                    className="inline-flex items-center gap-1.5 text-xs text-stone-500 hover:text-rose-700 dark:hover:text-rose-400 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    Favorilerden Kaldır
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenArticlePage(article.pageNumber)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#9A3412] dark:text-[#E07A4B] hover:underline cursor-pointer"
                  >
                    Dergide Aç
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* LocalStorage Likes */}
      <div className="space-y-4">
        <div className="flex items-center justify-between border-b border-stone-200 dark:border-stone-800 pb-2">
          <h3 className="text-xl font-editorial font-semibold text-stone-900 dark:text-stone-100">
            Beğendiğiniz Etkinlikler ({likedArticles.length})
          </h3>
        </div>

        {likedArticles.length === 0 ? (
          <p className="text-xs text-stone-500 dark:text-stone-400">
            Henüz beğeni bıraktığınız etkinlik yok. Her sayfanın altındaki kalp simgesine basarak öğrencilerin çalışmalarını destekleyebilirsiniz.
          </p>
        ) : (
          <div className="divide-y divide-stone-200 dark:divide-stone-800 border border-stone-200 dark:border-stone-800 bg-[#FCFBF8] dark:bg-[#1A1815]">
            {likedArticles.map((article) => {
              const totalLikes = getBaseLikeCount(article.id, article.pageNumber) + 1;
              return (
                <div
                  key={article.id}
                  className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div>
                    <p className="text-xs text-stone-500 dark:text-stone-400">
                      Sayfa {article.pageNumber} · {article.schoolName}
                    </p>
                    <p className="font-editorial text-base font-medium text-stone-900 dark:text-stone-100">
                      {article.title}
                    </p>
                  </div>
                  <div className="flex items-center gap-3 shrink-0">
                    <button
                      type="button"
                      onClick={() => onToggleLike(article.id)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium border border-stone-300 dark:border-stone-700 cursor-pointer"
                    >
                      <Heart className="w-3.5 h-3.5 fill-current text-rose-500" />
                      <span className="font-mono-tabular">{totalLikes}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onOpenArticlePage(article.pageNumber)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#9A3412] dark:text-[#E07A4B] hover:underline cursor-pointer"
                    >
                      <Bookmark className="w-3.5 h-3.5" />
                      Aç
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};
