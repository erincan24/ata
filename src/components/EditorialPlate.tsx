import React, { useState } from 'react';
import { SvgMotif } from '../types/magazine';

interface EditorialPlateProps {
  imageUrl?: string;
  alt: string;
  motif: SvgMotif;
  caption?: string;
  compact?: boolean;
}

const MOTIF_TITLES: Record<SvgMotif, string> = {
  robotics: 'Otonom Sistem ve Kodlama İllüstrasyonu',
  copper: 'Erzincan Bakır ve El Sanatları İllüstrasyonu',
  science: 'Deneysel Bilim ve Laboratuvar İllüstrasyonu',
  music: 'Anadolu Ezgileri ve Sahne İllüstrasyonu',
  literature: 'Edebiyat ve Yaratıcı Yazarlık İllüstrasyonu',
  sports: 'Okul Sporları ve Strateji İllüstrasyonu',
  botanical: 'Erzincan Doğası ve Ekoloji İllüstrasyonu',
  astronomy: 'Gökküre ve Yıldız Gözlem İllüstrasyonu',
  architecture: 'Tarihî Mimari ve Kültür İllüstrasyonu',
  textile: 'Doğal Boya ve Tasarım İllüstrasyonu',
  geometry: 'Matematik, Kriptoloji ve Geometri İllüstrasyonu',
  theater: 'Sahne Sanatları ve Masal İllüstrasyonu',
};

const MOTIF_BACKDROPS: Record<SvgMotif, string> = {
  robotics: 'from-sky-100 via-indigo-50 to-cyan-100 dark:from-sky-950/60 dark:via-indigo-950/50 dark:to-slate-900',
  copper: 'from-amber-100 via-orange-50 to-rose-100 dark:from-amber-950/50 dark:via-orange-950/40 dark:to-stone-900',
  science: 'from-cyan-100 via-sky-50 to-emerald-100 dark:from-cyan-950/50 dark:via-sky-950/40 dark:to-slate-900',
  music: 'from-rose-100 via-amber-50 to-orange-100 dark:from-rose-950/50 dark:via-amber-950/40 dark:to-stone-900',
  literature: 'from-indigo-100 via-amber-50 to-sky-100 dark:from-indigo-950/50 dark:via-slate-900 dark:to-amber-950/40',
  sports: 'from-emerald-100 via-teal-50 to-lime-100 dark:from-emerald-950/50 dark:via-teal-950/40 dark:to-slate-900',
  botanical: 'from-emerald-100 via-teal-50 to-amber-100 dark:from-emerald-950/50 dark:via-teal-950/40 dark:to-stone-900',
  astronomy: 'from-indigo-900 via-blue-900 to-amber-700 dark:from-indigo-950 dark:via-slate-900 dark:to-amber-950',
  architecture: 'from-amber-100 via-stone-100 to-sky-100 dark:from-amber-950/50 dark:via-stone-900 dark:to-sky-950/40',
  textile: 'from-pink-100 via-amber-50 to-teal-100 dark:from-rose-950/50 dark:via-amber-950/40 dark:to-teal-950/40',
  geometry: 'from-violet-100 via-sky-50 to-amber-100 dark:from-violet-950/50 dark:via-sky-950/40 dark:to-slate-900',
  theater: 'from-rose-100 via-amber-50 to-indigo-100 dark:from-rose-950/50 dark:via-amber-950/40 dark:to-indigo-950/40',
};

function MotifIllustration({ motif }: { motif: SvgMotif }) {
  switch (motif) {
    case 'robotics':
      return (
        <svg viewBox="0 0 360 210" className="w-full h-full" aria-hidden="true">
          <circle cx="180" cy="105" r="78" fill="#DBEAFE" opacity="0.7" />
          <circle cx="180" cy="105" r="52" fill="#BFDBFE" stroke="#2563EB" strokeWidth="1.5" strokeDasharray="4 4" />
          <path d="M90 105 L270 105 M180 28 L180 182" stroke="#3B82F6" strokeWidth="1" opacity="0.4" />
          <polygon points="180,65 220,105 180,145 140,105" fill="#1D4ED8" opacity="0.18" stroke="#1D4ED8" strokeWidth="2" />
          <circle cx="106" cy="58" r="18" fill="#FDE68A" stroke="#D97706" strokeWidth="2" />
          <circle cx="254" cy="58" r="18" fill="#A7F3D0" stroke="#059669" strokeWidth="2" />
          <circle cx="106" cy="152" r="18" fill="#A7F3D0" stroke="#059669" strokeWidth="2" />
          <circle cx="254" cy="152" r="18" fill="#FDE68A" stroke="#D97706" strokeWidth="2" />
          <line x1="120" y1="68" x2="156" y2="90" stroke="#1E40AF" strokeWidth="2.2" />
          <line x1="240" y1="68" x2="204" y2="90" stroke="#1E40AF" strokeWidth="2.2" />
          <line x1="120" y1="142" x2="156" y2="120" stroke="#1E40AF" strokeWidth="2.2" />
          <line x1="240" y1="142" x2="204" y2="120" stroke="#1E40AF" strokeWidth="2.2" />
          <circle cx="180" cy="105" r="12" fill="#DC2626" stroke="#FFFFFF" strokeWidth="2.5" />
        </svg>
      );
    case 'astronomy':
      return (
        <svg viewBox="0 0 360 210" className="w-full h-full" aria-hidden="true">
          <ellipse cx="180" cy="105" rx="125" ry="48" transform="rotate(-14 180 105)" fill="none" stroke="#93C5FD" strokeWidth="1.6" />
          <ellipse cx="180" cy="105" rx="90" ry="30" transform="rotate(18 180 105)" fill="none" stroke="#FCD34D" strokeWidth="1.2" strokeDasharray="4 3" />
          <circle cx="180" cy="105" r="28" fill="#F59E0B" stroke="#FEF3C7" strokeWidth="2.5" />
          <circle cx="248" cy="72" r="11" fill="#38BDF8" stroke="#E0F2FE" strokeWidth="1.5" />
          <circle cx="96" cy="128" r="9" fill="#FB7185" stroke="#FFE4E6" strokeWidth="1.5" />
          <circle cx="72" cy="48" r="3" fill="#FEF08A" />
          <circle cx="282" cy="44" r="3.5" fill="#FEF08A" />
          <circle cx="298" cy="158" r="3" fill="#BAE6FD" />
          <circle cx="62" cy="154" r="3" fill="#BAE6FD" />
        </svg>
      );
    case 'botanical':
      return (
        <svg viewBox="0 0 360 210" className="w-full h-full" aria-hidden="true">
          <path d="M35 178 Q120 155 190 172 T325 168 L325 192 L35 192 Z" fill="#6EE7B7" opacity="0.55" />
          <circle cx="275" cy="54" r="22" fill="#FDE047" opacity="0.85" />
          <path d="M180 180 C180 124 178 76 180 34" stroke="#047857" strokeWidth="3" fill="none" />
          <path d="M180 144 C144 134 120 112 110 88 C138 96 162 118 180 144 Z" fill="#10B981" stroke="#065F46" strokeWidth="1.5" />
          <path d="M180 126 C216 116 242 94 252 68 C222 76 196 98 180 126 Z" fill="#34D399" stroke="#065F46" strokeWidth="1.5" />
          <path d="M180 94 C150 82 136 58 132 38 C158 48 172 70 180 94 Z" fill="#059669" stroke="#064E3B" strokeWidth="1.5" />
          <path d="M180 78 C210 66 224 44 228 24 C204 34 190 54 180 78 Z" fill="#6EE7B7" stroke="#065F46" strokeWidth="1.5" />
          <circle cx="180" cy="28" r="10" fill="#F43F5E" stroke="#FFE4E6" strokeWidth="2" />
          <circle cx="110" cy="158" r="7" fill="#F59E0B" />
          <circle cx="248" cy="154" r="6" fill="#38BDF8" />
        </svg>
      );
    case 'architecture':
      return (
        <svg viewBox="0 0 360 210" className="w-full h-full" aria-hidden="true">
          <circle cx="285" cy="52" r="20" fill="#FDBA74" opacity="0.8" />
          <rect x="86" y="48" width="188" height="134" fill="#FEF3C7" stroke="#B45309" strokeWidth="2" />
          <path d="M126 182 L126 100 C126 68 180 52 180 52 C180 52 234 68 234 100 L234 182" fill="#0284C7" opacity="0.22" stroke="#0369A1" strokeWidth="2.2" />
          <path d="M148 182 L148 112 C148 92 180 78 180 78 C180 78 212 92 212 112 L212 182" fill="#F59E0B" opacity="0.25" stroke="#B45309" strokeWidth="1.5" />
          <polygon points="180,22 204,48 156,48" fill="#D97706" stroke="#92400E" strokeWidth="1.5" />
          <circle cx="180" cy="122" r="16" fill="#0EA5E9" stroke="#FFFFFF" strokeWidth="2" />
          <path d="M54 182 L306 182" stroke="#78350F" strokeWidth="2" />
        </svg>
      );
    case 'sports':
      return (
        <svg viewBox="0 0 360 210" className="w-full h-full" aria-hidden="true">
          <circle cx="180" cy="105" r="72" fill="#FFFFFF" stroke="#0F766E" strokeWidth="2.5" />
          <circle cx="180" cy="105" r="52" fill="#CCFBF1" stroke="#0D9488" strokeWidth="2" />
          <circle cx="180" cy="105" r="32" fill="#FDE68A" stroke="#D97706" strokeWidth="2" />
          <circle cx="180" cy="105" r="14" fill="#E11D48" stroke="#FFFFFF" strokeWidth="2" />
          <path d="M84 105 L276 105 M180 18 L180 192" stroke="#0F766E" strokeWidth="1" opacity="0.45" />
        </svg>
      );
    case 'geometry':
      return (
        <svg viewBox="0 0 360 210" className="w-full h-full" aria-hidden="true">
          <rect x="108" y="34" width="144" height="144" fill="#EDE9FE" stroke="#6D28D9" strokeWidth="2" />
          <rect x="128" y="54" width="104" height="104" transform="rotate(45 180 106)" fill="#BAE6FD" opacity="0.8" stroke="#0284C7" strokeWidth="2" />
          <circle cx="180" cy="106" r="52" fill="none" stroke="#F59E0B" strokeWidth="2" />
          <polygon points="180,52 232,146 128,146" fill="#F43F5E" opacity="0.35" stroke="#BE123C" strokeWidth="2" />
          <circle cx="180" cy="106" r="10" fill="#4F46E5" />
        </svg>
      );
    case 'copper':
    case 'textile':
      return (
        <svg viewBox="0 0 360 210" className="w-full h-full" aria-hidden="true">
          <circle cx="180" cy="105" r="72" fill="#FEF3C7" stroke="#D97706" strokeWidth="2" />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => (
            <ellipse
              key={angle}
              cx="180"
              cy="68"
              rx="13"
              ry="28"
              transform={`rotate(${angle} 180 105)`}
              fill={i % 2 === 0 ? '#FB7185' : '#2DD4BF'}
              opacity="0.55"
              stroke={i % 2 === 0 ? '#BE123C' : '#0F766E'}
              strokeWidth="1.5"
            />
          ))}
          <circle cx="180" cy="105" r="14" fill="#F59E0B" stroke="#FFFFFF" strokeWidth="2.5" />
        </svg>
      );
    case 'music':
    case 'theater':
      return (
        <svg viewBox="0 0 360 210" className="w-full h-full" aria-hidden="true">
          {[56, 80, 104, 128, 152].map((y) => (
            <line key={y} x1="48" y1={y} x2="312" y2={y} stroke="#94A3B8" strokeWidth="1.1" opacity="0.6" />
          ))}
          <path d="M70 132 Q126 42 180 104 T290 76" fill="none" stroke="#E11D48" strokeWidth="2.8" />
          <circle cx="128" cy="96" r="12" fill="#4F46E5" />
          <line x1="140" y1="96" x2="140" y2="44" stroke="#4F46E5" strokeWidth="2.4" />
          <circle cx="222" cy="116" r="12" fill="#D97706" />
          <line x1="234" y1="116" x2="234" y2="58" stroke="#D97706" strokeWidth="2.4" />
          <line x1="140" y1="44" x2="234" y2="58" stroke="#1E293B" strokeWidth="3.5" />
        </svg>
      );
    case 'science':
      return (
        <svg viewBox="0 0 360 210" className="w-full h-full" aria-hidden="true">
          <circle cx="180" cy="110" r="76" fill="#E0F2FE" opacity="0.7" />
          <path d="M158 34 L202 34 M165 34 L165 78 L120 158 C115 166 122 174 134 174 L226 174 C238 174 245 166 240 158 L195 78 L195 34" fill="#FFFFFF" stroke="#0284C7" strokeWidth="2.2" />
          <path d="M132 136 Q180 124 228 136 L238 158 C242 164 236 172 226 172 L134 172 C124 172 118 164 122 158 Z" fill="#10B981" opacity="0.65" />
          <circle cx="164" cy="152" r="5" fill="#FFFFFF" />
          <circle cx="192" cy="144" r="4" fill="#FEF08A" />
          <ellipse cx="268" cy="64" rx="34" ry="13" transform="rotate(-28 268 64)" fill="none" stroke="#F59E0B" strokeWidth="1.8" />
          <ellipse cx="268" cy="64" rx="34" ry="13" transform="rotate(28 268 64)" fill="none" stroke="#4F46E5" strokeWidth="1.8" />
          <circle cx="268" cy="64" r="6" fill="#E11D48" />
        </svg>
      );
    case 'literature':
    default:
      return (
        <svg viewBox="0 0 360 210" className="w-full h-full" aria-hidden="true">
          <circle cx="180" cy="105" r="76" fill="#EEF2FF" opacity="0.8" />
          <path d="M180 54 C148 42 108 42 82 54 L82 160 C108 148 148 148 180 162 C212 148 252 148 278 160 L278 54 C252 42 212 42 180 54 Z" fill="#FFFFFF" stroke="#4338CA" strokeWidth="2.2" />
          <line x1="180" y1="54" x2="180" y2="162" stroke="#4338CA" strokeWidth="1.8" />
          <line x1="102" y1="78" x2="158" y2="76" stroke="#F59E0B" strokeWidth="2.2" />
          <line x1="102" y1="98" x2="158" y2="96" stroke="#6366F1" strokeWidth="1.6" />
          <line x1="102" y1="118" x2="148" y2="116" stroke="#6366F1" strokeWidth="1.6" />
          <line x1="202" y1="76" x2="258" y2="78" stroke="#10B981" strokeWidth="2.2" />
          <line x1="202" y1="96" x2="258" y2="98" stroke="#6366F1" strokeWidth="1.6" />
          <line x1="202" y1="116" x2="246" y2="118" stroke="#6366F1" strokeWidth="1.6" />
        </svg>
      );
  }
}

export const EditorialPlate: React.FC<EditorialPlateProps> = ({
  imageUrl,
  alt,
  motif,
  caption,
  compact = false,
}) => {
  const [imgFailed, setImgFailed] = useState(false);

  const showImage = Boolean(imageUrl) && !imgFailed;

  return (
    <figure className="w-full">
      <div
        className={`relative w-full overflow-hidden border border-stone-200 dark:border-stone-800 ${
          compact ? 'aspect-[16/9]' : 'aspect-[4/3]'
        } ${showImage ? 'bg-stone-100 dark:bg-stone-900' : `bg-gradient-to-br ${MOTIF_BACKDROPS[motif]}`}`}
      >
        {showImage ? (
          <img
            src={imageUrl}
            alt={alt}
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-3">
            <div className="w-full max-w-[300px] flex-1 flex items-center justify-center">
              <MotifIllustration motif={motif} />
            </div>
            <span
              className={`text-[11px] tracking-wider uppercase font-medium mt-1 text-center ${
                motif === 'astronomy'
                  ? 'text-amber-100'
                  : 'text-slate-700 dark:text-stone-200'
              }`}
            >
              {MOTIF_TITLES[motif]}
            </span>
          </div>
        )}
      </div>
      {caption && (
        <figcaption className="text-xs italic text-stone-500 dark:text-stone-400 mt-1.5 leading-snug">
          {caption}
        </figcaption>
      )}
    </figure>
  );
};
