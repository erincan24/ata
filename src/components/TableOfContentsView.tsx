import React, { useMemo, useState } from 'react';
import { ArrowUpRight, Bookmark, Heart, Search } from 'lucide-react';
import { EventCategory, MagazineArticle, MagazineIssue } from '../types/magazine';
import { getBaseLikeCount } from '../utils/persistence';

interface TableOfContentsViewProps {
  issue: MagazineIssue;
  favoriteIds: string[];
  likesMap: Record<string, boolean>;
  onOpenArticlePage: (pageNumber: number) => void;
  onToggleFavorite: (articleId: string) => void;
}

const CATEGORIES: Array<EventCategory | 'Tümü'> = [
  'Tümü',
  'Bilim ve Teknoloji',
  'Sanat ve Tasarım',
  'Kültür ve Edebiyat',
  'Spor ve Başarı',
  'Sosyal Sorumluluk',
  'Doğa ve Çevre',
];

export const TableOfContentsView: React.FC<TableOfContentsViewProps> = ({
  issue,
  favoriteIds,
  likesMap,
  onOpenArticlePage,
  onToggleFavorite,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<EventCategory | 'Tümü'>('Tümü');
  const [searchQuery, setSearchQuery] = useState('');

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLocaleLowerCase('tr-TR');
    return issue.articles.filter((a) => {
      const catMatch = selectedCategory === 'Tümü' || a.category === selectedCategory;
      const qMatch =
        !q ||
        a.title.toLocaleLowerCase('tr-TR').includes(q) ||
        a.schoolName.toLocaleLowerCase('tr-TR').includes(q) ||
        a.district.toLocaleLowerCase('tr-TR').includes(q);
      return catMatch && qMatch;
    });
  }, [issue.articles, selectedCategory, searchQuery]);

  const renderTierSection = (title: string, description: string, items: MagazineArticle[]) => {
    if (items.length === 0) return null;
    return (
      <div className="space-y-4">
        <div className="pb-3 border-b border-stone-200 dark:border-stone-800 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
          <div>
            <h3 className="text-xl font-editorial font-semibold text-stone-900 dark:text-stone-100">
              {title}
            </h3>
            <p className="text-xs text-stone-500 dark:text-stone-400 mt-0.5">{description}</p>
          </div>
          <span className="text-xs font-mono-tabular text-stone-500 dark:text-stone-400">
            {items.length} Sayfa
          </span>
        </div>

        <div className="divide-y divide-stone-200 dark:divide-stone-800">
          {items.map((article) => {
            const isFav = favoriteIds.includes(article.id);
            const isLiked = Boolean(likesMap[article.id]);
            const likes = getBaseLikeCount(article.id, article.pageNumber) + (isLiked ? 1 : 0);

            return (
              <div
                key={article.id}
                className="py-4 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:bg-stone-100/60 dark:hover:bg-stone-800/30 px-2 transition-colors"
              >
                <div className="flex items-start gap-4 min-w-0">
                  <span className="font-mono-tabular text-lg font-medium text-[#9A3412] dark:text-[#E07A4B] shrink-0 w-9">
                    {String(article.pageNumber).padStart(2, '0')}
                  </span>
                  <div className="min-w-0 space-y-1">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-stone-500 dark:text-stone-400">
                      <span className="font-medium text-stone-700 dark:text-stone-300">
                        {article.category}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{article.schoolName}</span>
                      <span aria-hidden="true">·</span>
                      <span>{article.district}</span>
                      <span aria-hidden="true">·</span>
                      <span>{article.eventDate}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => onOpenArticlePage(article.pageNumber)}
                      className="text-left font-editorial text-lg font-medium text-stone-900 dark:text-stone-100 hover:text-[#9A3412] dark:hover:text-[#E07A4B] transition-colors cursor-pointer"
                    >
                      {article.title}
                    </button>
                    <p className="text-xs text-stone-600 dark:text-stone-400 line-clamp-1">
                      {article.subtitle}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 shrink-0 self-end md:self-center">
                  <span className="inline-flex items-center gap-1 text-xs font-mono-tabular text-stone-500 dark:text-stone-400">
                    <Heart className={`w-3.5 h-3.5 ${isLiked ? 'fill-current text-rose-500' : ''}`} />
                    {likes}
                  </span>
                  <button
                    type="button"
                    onClick={() => onToggleFavorite(article.id)}
                    aria-label={isFav ? 'Favoriden çıkar' : 'Favoriye ekle'}
                    className={`p-2 border transition-colors cursor-pointer ${
                      isFav
                        ? 'bg-[#9A3412] border-[#9A3412] text-white'
                        : 'border-stone-300 dark:border-stone-700 text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-white'
                    }`}
                  >
                    <Bookmark className={`w-3.5 h-3.5 ${isFav ? 'fill-current' : ''}`} />
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenArticlePage(article.pageNumber)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold border border-stone-300 dark:border-stone-700 bg-white dark:bg-[#141210] text-stone-900 dark:text-stone-100 hover:border-[#9A3412] transition-colors whitespace-nowrap cursor-pointer"
                  >
                    Sayfaya Git
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  return (
    <section className="space-y-8">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-6 border-b border-stone-200 dark:border-stone-800">
        <div>
          <p className="text-xs uppercase tracking-widest text-[#9A3412] dark:text-[#E07A4B] font-semibold">
            {issue.issueNumber} · {issue.periodLabel}
          </p>
          <h2 className="mt-2 text-3xl sm:text-4xl font-editorial font-semibold text-stone-900 dark:text-stone-50 [text-wrap:balance]">
            30 Sayfalık Tam Dizin ve Etkinlik Arşivi
          </h2>
          <p className="mt-2 text-sm text-stone-600 dark:text-stone-300 max-w-2xl">
            İlk 10 sayfada dönemimizin en dikkat çekici bilim, sanat ve yarışma başarıları; sonraki sayfalarda ise ilçe ve okul bazlı seçkin öğrenci faaliyetleri yer almaktadır.
          </p>
        </div>

        <div className="relative w-full lg:w-80">
          <Search className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Okul, ilçe veya etkinlik ara..."
            className="w-full pl-9 pr-4 py-2.5 text-sm bg-white dark:bg-[#1A1815] border border-stone-300 dark:border-stone-700 text-stone-900 dark:text-stone-100 focus:outline-none focus:border-[#9A3412]"
          />
        </div>
      </div>

      {/* Category Segmented Filter */}
      <div className="flex flex-wrap items-center gap-1.5 p-1 bg-[#EFECE5] dark:bg-[#1E1C18] border border-stone-200 dark:border-stone-800 w-fit">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setSelectedCategory(cat)}
            className={`px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
              selectedCategory === cat
                ? 'bg-white dark:bg-[#2A2722] text-stone-900 dark:text-white shadow-sm'
                : 'text-stone-600 dark:text-stone-300 hover:text-stone-900 dark:hover:text-white'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="py-14 text-center border border-stone-200 dark:border-stone-800 bg-white/60 dark:bg-[#1A1815]">
          <p className="font-editorial text-xl text-stone-800 dark:text-stone-200">
            Arama kriterine uygun etkinlik bulunamadı
          </p>
          <p className="text-xs text-stone-500 dark:text-stone-400 mt-1">
            Kategori filtresini veya arama sözcüğünü temizleyerek 30 sayfanın tamamını görebilirsiniz.
          </p>
        </div>
      ) : (
        <div className="space-y-10">
          {renderTierSection(
            'Öncelik I · Manşet ve İl/Bölge Zirvesi Etkinlikleri (Sayfa 01–10)',
            'İki bağımsız ajan tarafından en yüksek editoryal ve öğrenci etkisi puanı verilen öncelikli dosyalar.',
            filtered.filter((a) => a.pageNumber <= 10)
          )}
          {renderTierSection(
            'Öncelik II · Bilim, Kültür, Sanat ve Sosyal Projeler (Sayfa 11–20)',
            'Merkez ve ilçelerdeki okulların tematik sergileri, bilim fuarları ve toplumsal dayanışma çalışmaları.',
            filtered.filter((a) => a.pageNumber > 10 && a.pageNumber <= 20)
          )}
          {renderTierSection(
            'Öncelik III · Okullardan Seçkin Öğrenci Haberleri (Sayfa 21–30)',
            'Kulüp çalışmaları, yerel doğa gözlemleri ve okul içi öğrenci yarışmaları.',
            filtered.filter((a) => a.pageNumber > 20)
          )}
        </div>
      )}
    </section>
  );
};
