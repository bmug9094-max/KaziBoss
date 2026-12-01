/**
 * LANGUES DE L'APPLICATION (FR / SW / LN / EN)
 * -------------------------------------------
 * Langue principale obligatoire : FRANÇAIS (par défaut pour tous les nouveaux arrivants).
 * Langues complémentaires pour nos clients cibles :
 *  - Kiswahili (Afrique de l'Est, RDC Est : Bukavu, Goma, Lubumbashi - berceau de "Kazi")
 *  - Lingála (Kinshasa, Congo Ouest, Brazzaville)
 *  - English (Zone anglophone et international)
 */
export type Lang = 'fr' | 'sw' | 'ln' | 'en';

export interface LangOption {
  id: Lang;
  label: string;
  code: string;
  flag: string;
  nativeName: string;
}

export const LANGUAGES: LangOption[] = [
  { id: 'fr', label: 'Français', code: 'FR', flag: '🇫🇷', nativeName: 'Français (Principal)' },
  { id: 'sw', label: 'Kiswahili', code: 'SW', flag: '🇹🇿', nativeName: 'Kiswahili' },
  { id: 'ln', label: 'Lingála', code: 'LN', flag: '🇨🇩', nativeName: 'Lingála' },
  { id: 'en', label: 'English', code: 'EN', flag: '🇬🇧', nativeName: 'English' },
];

const KEY = 'kaziboss.lang';

/**
 * Détection de langue :
 * Le Français est TOUJOURS la langue principale par défaut.
 * Le choix de l'utilisateur n'est pris en compte que s'il a explicitement choisi une autre langue.
 */
function detect(): Lang {
  try {
    const saved = localStorage.getItem(KEY);
    if (saved) {
      const parsed = JSON.parse(saved) as Lang;
      if (['fr', 'sw', 'ln', 'en'].includes(parsed)) return parsed;
    }
  } catch {
    /* stockage indisponible */
  }
  // Par défaut absolu : Français comme langue principale
  return 'fr';
}

export const LANG: Lang = detect();
export const isFR = LANG === 'fr';
export const isSW = LANG === 'sw';
export const isLN = LANG === 'ln';
export const isEN = LANG === 'en';

/** Texte selon la langue active (Français par défaut si traduction manquante). */
export function L<T>(fr: T, en?: T, sw?: T, ln?: T): T {
  if (LANG === 'sw' && sw !== undefined) return sw;
  if (LANG === 'ln' && ln !== undefined) return ln;
  if (LANG === 'en' && en !== undefined) return en;
  return fr;
}

/** Locale pour les nombres et les dates. */
export const LOCALE =
  LANG === 'en' ? 'en-US' : LANG === 'sw' ? 'sw-TZ' : LANG === 'ln' ? 'fr-CD' : 'fr-FR';

export function setLang(lang: Lang): void {
  if (lang === LANG) return;
  try {
    localStorage.setItem(KEY, JSON.stringify(lang));
  } catch {
    /* stockage indisponible : le changement ne survivra pas au rechargement */
  }
  window.location.reload();
}

/** Montant en dollars : « 12 $ » en français/swahili/lingala, « $12 » en anglais (signe devant). */
export function usd(n: number | string): string {
  if (LANG === 'en') {
    const s = String(n);
    return s.startsWith('-') || s.startsWith('−') ? `-$${s.slice(1)}` : `$${s}`;
  }
  return `${n} $`;
}

if (typeof document !== 'undefined') document.documentElement.lang = LANG;
