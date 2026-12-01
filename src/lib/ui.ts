/**
 * Petits événements d'interface globaux : n'importe quel écran peut ouvrir l'inscription
 * ou envoyer le joueur vers la boutique, sans faire passer des callbacks partout.
 */
import type { TabId } from '../components/BottomNav';

export type AuthReason = 'save' | 'buy' | 'leaderboard' | 'referral' | 'default';
export type AuthMode = 'signup' | 'signin' | 'reset';

export interface AuthEventDetail {
  reason: AuthReason;
  mode?: AuthMode;
}

const NAV = 'kaziboss:navigate';
const AUTH = 'kaziboss:auth';

/** Va sur un onglet, et fait défiler jusqu'à l'élément `anchor` (id HTML) s'il est donné. */
export function goTo(tab: TabId, anchor?: string): void {
  window.dispatchEvent(new CustomEvent(NAV, { detail: { tab, anchor } }));
}

export function onGoTo(fn: (tab: TabId, anchor?: string) => void): () => void {
  const h = (e: Event) => {
    const d = (e as CustomEvent<{ tab: TabId; anchor?: string }>).detail;
    fn(d.tab, d.anchor);
  };
  window.addEventListener(NAV, h);
  return () => window.removeEventListener(NAV, h);
}

/** Ouvre la feuille de création de compte ou de connexion. */
export function openAuth(reason: AuthReason = 'default', mode: AuthMode = 'signup'): void {
  window.dispatchEvent(new CustomEvent(AUTH, { detail: { reason, mode } }));
}

export function onOpenAuth(fn: (detail: AuthEventDetail) => void): () => void {
  const h = (e: Event) => {
    const d = (e as CustomEvent<AuthEventDetail | AuthReason>).detail;
    if (typeof d === 'string') {
      fn({ reason: d, mode: 'signup' });
    } else {
      fn(d || { reason: 'default', mode: 'signup' });
    }
  };
  window.addEventListener(AUTH, h);
  return () => window.removeEventListener(AUTH, h);
}

const FEEDBACK = 'kaziboss:feedback';

export interface FeedbackRequest {
  kind?: 'idea' | 'bug' | 'other';
  /** Où le joueur était (écran, carte…), joint à l'avis */
  context?: Record<string, unknown>;
}

/** Ouvre le formulaire « Donner mon avis ». */
export function openFeedback(req: FeedbackRequest = {}): void {
  window.dispatchEvent(new CustomEvent(FEEDBACK, { detail: req }));
}

export function onOpenFeedback(fn: (req: FeedbackRequest) => void): () => void {
  const h = (e: Event) => fn((e as CustomEvent<FeedbackRequest>).detail);
  window.addEventListener(FEEDBACK, h);
  return () => window.removeEventListener(FEEDBACK, h);
}

/** Petite vibration (Android) pour donner du corps aux actions. Sans effet ailleurs. */
export function haptic(ms = 12): void {
  try {
    navigator.vibrate?.(ms);
  } catch {
    /* non supporté */
  }
}
