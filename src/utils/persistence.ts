import { MagazineIssue } from '../types/magazine';

const FAVORITES_COOKIE_NAME = 'erzincan_meb_favorites';
const FAVORITES_STORAGE_KEY = 'erzincan_meb_favorites_v1';
const LIKES_STORAGE_KEY = 'erzincan_meb_likes_v1';
const THEME_STORAGE_KEY = 'erzincan_meb_theme_v1';
const FONT_SCALE_STORAGE_KEY = 'erzincan_meb_font_scale_v1';
const CUSTOM_ISSUE_STORAGE_KEY = 'erzincan_meb_custom_issue_v1';

export type FontScaleLevel = 0 | 1 | 2 | 3;

function readLegacyCookieFavorites(): string[] {
  if (typeof document === 'undefined') return [];
  try {
    const cookies = document.cookie.split(';').map((c) => c.trim());
    const match = cookies.find((c) => c.startsWith(`${FAVORITES_COOKIE_NAME}=`));
    if (!match) return [];
    const rawValue = decodeURIComponent(match.slice(FAVORITES_COOKIE_NAME.length + 1));
    const parsed = JSON.parse(rawValue);
    return Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

/**
 * Reads favorite article IDs from `localStorage` (migrating any legacy cookie favorites).
 */
export function getFavoriteIds(): string[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(FAVORITES_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        return parsed.filter((x): x is string => typeof x === 'string');
      }
    }
    const legacy = readLegacyCookieFavorites();
    if (legacy.length > 0) {
      saveFavoriteIds(legacy);
      return legacy;
    }
    return [];
  } catch {
    return readLegacyCookieFavorites();
  }
}

/**
 * Persists favorite article IDs into `localStorage` (and mirrors to browser cookies).
 */
export function saveFavoriteIds(ids: string[]): void {
  const uniqueIds = Array.from(new Set(ids));
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(uniqueIds));
    } catch {
      // Ignore storage quota errors
    }
  }
  if (typeof document !== 'undefined') {
    const encoded = encodeURIComponent(JSON.stringify(uniqueIds));
    const maxAgeSeconds = 60 * 60 * 24 * 365;
    document.cookie = `${FAVORITES_COOKIE_NAME}=${encoded}; path=/; max-age=${maxAgeSeconds}; SameSite=Lax`;
  }
}

/**
 * Reads user likes map from `localStorage`.
 */
export function getLikesFromStorage(): Record<string, boolean> {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(LIKES_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

/**
 * Saves user likes map to `localStorage`.
 */
export function saveLikesToStorage(likes: Record<string, boolean>): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(LIKES_STORAGE_KEY, JSON.stringify(likes));
  } catch {
    // Storage quota exceeded or unavailable
  }
}

/**
 * Deterministic initial community applause count per article ID so counts feel grounded and consistent.
 */
export function getBaseLikeCount(articleId: string, pageNumber: number): number {
  let hash = 0;
  for (let i = 0; i < articleId.length; i++) {
    hash = (hash * 31 + articleId.charCodeAt(i)) % 97;
  }
  const priorityBoost = pageNumber <= 10 ? 48 : pageNumber <= 20 ? 26 : 14;
  return priorityBoost + (hash % 39);
}

export function getSavedTheme(): 'light' | 'dark' {
  if (typeof window === 'undefined') return 'light';
  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    return saved === 'dark' ? 'dark' : 'light';
  } catch {
    return 'light';
  }
}

export function saveThemePreference(theme: 'light' | 'dark'): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    // Ignore storage error
  }
}

export function getSavedFontScale(): FontScaleLevel {
  if (typeof window === 'undefined') return 1;
  try {
    const raw = Number(window.localStorage.getItem(FONT_SCALE_STORAGE_KEY));
    if (raw === 0 || raw === 1 || raw === 2 || raw === 3) return raw;
    return 1;
  } catch {
    return 1;
  }
}

export function saveFontScalePreference(scale: FontScaleLevel): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(FONT_SCALE_STORAGE_KEY, String(scale));
  } catch {
    // Ignore storage error
  }
}

export function getStoredCustomIssue(): MagazineIssue | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(CUSTOM_ISSUE_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as MagazineIssue;
    if (parsed && Array.isArray(parsed.articles) && parsed.articles.length > 0) {
      return parsed;
    }
    return null;
  } catch {
    return null;
  }
}

export function saveCustomIssue(issue: MagazineIssue | null): void {
  if (typeof window === 'undefined') return;
  try {
    if (!issue) {
      window.localStorage.removeItem(CUSTOM_ISSUE_STORAGE_KEY);
    } else {
      window.localStorage.setItem(CUSTOM_ISSUE_STORAGE_KEY, JSON.stringify(issue));
    }
  } catch {
    // Ignore storage error
  }
}
