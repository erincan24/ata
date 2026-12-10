import React, { useState } from 'react';
import { Check, Copy, ExternalLink, X } from 'lucide-react';
import { MagazineArticle } from '../types/magazine';

interface SocialShareModalProps {
  article: MagazineArticle | null;
  onClose: () => void;
}

export const SocialShareModal: React.FC<SocialShareModalProps> = ({ article, onClose }) => {
  const [copied, setCopied] = useState(false);

  if (!article) return null;

  const shareUrl = typeof window !== 'undefined' ? `${window.location.origin}/#sayfa-${article.pageNumber}` : '';
  const captionText = `${article.title} — ${article.schoolName} (${article.district})\n\nErzincan İl Millî Eğitim Müdürlüğü Dijital Etkinlik Dergisi · Sayfa ${article.pageNumber}\n${shareUrl}\n\n#ErzincanEğitim #ErzincanMEB #ÖğrenciBaşarıları`;

  const handleCopyCaption = async () => {
    try {
      await navigator.clipboard.writeText(captionText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="instagram-share-title"
    >
      <div className="w-full max-w-md bg-[#F7F4EE] dark:bg-[#1C1A17] text-[#1C1917] dark:text-[#F2EFE9] border border-stone-300 dark:border-stone-700 p-6 shadow-2xl">
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-stone-200 dark:border-stone-800">
          <div>
            <p className="text-xs uppercase tracking-widest text-[#9A3412] dark:text-[#E07A4B] font-medium">
              Instagram Paylaşım Kartı
            </p>
            <h3 id="instagram-share-title" className="text-xl font-editorial font-semibold mt-1">
              Hikâye ve Gönderi Metni Hazır
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Kapat"
            className="p-2 text-stone-500 hover:text-stone-900 dark:text-stone-400 dark:hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="mt-4 space-y-4">
          <div className="p-4 bg-white dark:bg-[#141210] border border-stone-200 dark:border-stone-800">
            <p className="text-xs text-stone-500 dark:text-stone-400">
              Sayfa {article.pageNumber} · {article.schoolName}
            </p>
            <p className="font-editorial text-base font-semibold mt-1 text-stone-900 dark:text-stone-100">
              {article.title}
            </p>
            <pre className="mt-3 text-xs whitespace-pre-wrap font-sans text-stone-600 dark:text-stone-300 leading-relaxed">
              {captionText}
            </pre>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleCopyCaption}
              className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold bg-[#9A3412] hover:bg-[#7C2D12] text-white transition-colors whitespace-nowrap"
            >
              {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              {copied ? 'Metin Kopyalandı' : 'Açıklamayı Kopyala'}
            </button>
            <a
              href="https://www.instagram.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-medium border border-stone-300 dark:border-stone-700 hover:bg-stone-200/60 dark:hover:bg-stone-800 transition-colors whitespace-nowrap"
            >
              Instagram’ı Aç
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
