import { Eye, EyeOff, Gift, Loader2, ShieldCheck } from 'lucide-react';
import { useEffect, useState, type FormEvent } from 'react';
import Sheet from '../../components/Sheet';
import { LEGAL_LINKS } from '../../config/legal';
import { REFERRAL_BONUS, SIGNUP_BONUS } from '../../config/shop';
import type { AuthReason } from '../../lib/ui';
import { usePlayer } from '../../state/PlayerContext';
import { L } from '../../i18n';

type Mode = 'signup' | 'signin' | 'reset';

const TITLES: Record<Mode, string> = {
  signup: L('Créer mon compte gratuit', 'Create my free account', 'Fungua akaunti ya bure', 'Fongola kónti ya ofele'),
  signin: L('Me connecter', 'Log in', 'Kuingia', 'Kokɔta'),
  reset: L('Mot de passe oublié', 'Forgot password', 'Umesahau nenosiri', 'Obosani mot de passe'),
};

/** Accroche adaptée au moment où l'inscription est proposée. */
const HOOKS: Record<AuthReason, { title: string; text: string }> = L<Record<AuthReason, { title: string; text: string }>>({
  save: { title: 'Ne perds pas ta progression', text: "Pour l'instant, tout est enregistré seulement sur ce téléphone. Un compte la met à l'abri en 30 secondes." },
  buy: { title: 'Un compte pour ton achat', text: 'Ton pack sera lié à ton compte et restera à toi, même si tu changes de téléphone.' },
  leaderboard: { title: 'Entre dans le classement', text: 'Mesure-toi aux autres boss de ta ville et grimpe chaque semaine.' },
  referral: { title: 'Ton lien de parrainage', text: `Invite tes amis et gagne ${REFERRAL_BONUS} KaziCoins pour chaque ami qui joue.` },
  default: { title: 'Rejoins les KaziBoss', text: 'Sauvegarde ta progression sur tous tes appareils, protège ton streak et accède au classement.' },
}, {
  save: { title: "Don't lose your progress", text: 'Right now, everything is saved only on this phone. An account keeps it safe in 30 seconds.' },
  buy: { title: 'An account for your purchase', text: 'Your pack will be linked to your account and stay yours, even if you change phones.' },
  leaderboard: { title: 'Join the leaderboard', text: 'Compete with the other bosses in your city and climb every week.' },
  referral: { title: 'Your referral link', text: `Invite your friends and earn ${REFERRAL_BONUS} KaziCoins for every friend who plays.` },
  default: { title: 'Join the KaziBosses', text: 'Save your progress across all devices, protect your streak and access the leaderboard.' },
});

export default function AuthSheet({
  open,
  reason = 'default',
  initialMode = 'signup',
  onClose,
}: {
  open: boolean;
  reason?: AuthReason;
  initialMode?: Mode;
  onClose: () => void;
}) {
  const { signIn, signUp, signInWithGoogle, requestPasswordReset, notify, profile } = usePlayer();
  const [mode, setMode] = useState<Mode>(initialMode);
  const [showPassword, setShowPassword] = useState(false);
  const hook = HOOKS[reason];

  useEffect(() => {
    if (open) {
      setMode(initialMode);
      setMessage(null);
      setShowPassword(false);
    }
  }, [open, initialMode]);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [username, setUsername] = useState(profile.username === 'Invité' || profile.username === 'Guest' ? '' : profile.username);
  const [city, setCity] = useState(profile.city);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<{ text: string; error: boolean } | null>(null);

  const switchTo = (m: Mode) => {
    setMode(m);
    setMessage(null);
  };

  const google = async () => {
    setMessage(null);
    setBusy(true);
    const res = await signInWithGoogle();
    setBusy(false);
    if (res.error) setMessage({ text: res.error, error: true });
  };

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setMessage(null);
    if (mode === 'reset') {
      setBusy(true);
      const res = await requestPasswordReset(email.trim());
      setBusy(false);
      return setMessage(res.error ? { text: res.error, error: true } : { text: res.info ?? '', error: false });
    }
    if (mode === 'signup' && username.trim().length < 3) return setMessage({ text: L('Pseudo : 3 caractères minimum.', 'Username: at least 3 characters.'), error: true });
    if (mode === 'signup' && password.length < 8) return setMessage({ text: L('Mot de passe : 8 caractères minimum.', 'Password: at least 8 characters.'), error: true });
    setBusy(true);
    const res = mode === 'signup' ? await signUp(email.trim(), password, username.trim(), city.trim()) : await signIn(email.trim(), password);
    setBusy(false);
    if (res.error) return setMessage({ text: res.error, error: true });
    if (res.info) return setMessage({ text: res.info, error: false });
    notify(mode === 'signup' ? L('🎉 Compte créé, progression sauvegardée !', '🎉 Account created, progress saved!') : L('Bon retour, boss !', 'Welcome back, boss!'), 'success');
    onClose();
  };

  return (
    <Sheet open={open} onClose={onClose} title={mode === 'signup' ? hook.title : TITLES[mode]}>
      {mode === 'signup' ? (
        <div className="mb-4">
          <div className="rounded-2xl border border-gold/40 bg-gold/10 p-3 text-center">
            <p className="text-xs font-extrabold text-gold flex items-center justify-center gap-1.5">
              <Gift size={16} /> {L(`+${SIGNUP_BONUS} KaziCoins offerts immédiatement`, `+${SIGNUP_BONUS} free KaziCoins immediately`)}
            </p>
            <p className="mt-1 text-[11px] text-ink/80 leading-snug">{hook.text}</p>
          </div>
        </div>
      ) : (
        <p className="mb-4 text-sm text-muted">
          {mode === 'reset'
            ? L("Indique l'email de ton compte : nous t'envoyons un lien pour choisir un nouveau mot de passe.", "Enter your account email: we'll send you a link to choose a new password.")
            : L('Content de te revoir, boss ! Connecte-toi pour retrouver ta boutique.', 'Good to see you again, boss! Log in to access your shop.')}
        </p>
      )}

      {/* ─── Bouton Google 1 Clic (Star de conversion sur mobile) ─── */}
      {mode !== 'reset' && (
        <div className="mb-4">
          <button
            type="button"
            onClick={() => void google()}
            disabled={busy}
            className="w-full flex items-center justify-center gap-3 rounded-2xl bg-white py-3.5 px-4 text-sm font-extrabold text-slate-900 shadow-md transition hover:bg-slate-100 active:scale-[0.98] disabled:opacity-60"
          >
            <GoogleIcon />
            <span>
              {L('Continuer avec Google (1 clic)', 'Continue with Google (1 click)', 'Endelea na Google (bofya 1)', 'Koba na Google (kofina 1)')}
            </span>
          </button>
          <p className="mt-1.5 text-center text-[11px] text-muted">
            {L(
              '⚡ Le plus rapide sur smartphone · Aucun mot de passe',
              '⚡ Fastest on mobile · No password required',
              '⚡ Haraka zaidi kwenye simu · Bila nenosiri',
              '⚡ Ya noki mingi na telefone · Kozanga mot de passe',
            )}
          </p>

          <div className="my-4 flex items-center gap-3 text-[11px] font-bold uppercase tracking-wider text-muted">
            <span className="h-px flex-1 bg-line" />{' '}
            {L('ou par email', 'or with email', 'au kwa barua pepe', 'to na email')}{' '}
            <span className="h-px flex-1 bg-line" />
          </div>
        </div>
      )}

      <form onSubmit={submit} className="space-y-3">
        {mode === 'signup' && (
          <div className="grid grid-cols-2 gap-3">
            <label className="block">
              <span className="label">
                {L('Prénom ou Pseudo', 'First name or username', 'Jina au jina la utani', 'Kombo to kombo ya lisano')}
              </span>
              <input
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Ex: Sarah"
                className="input text-sm"
                maxLength={24}
                required
                autoComplete="nickname"
              />
            </label>
            <label className="block">
              <span className="label">{L('Ville', 'City', 'Mji', 'Engumba')}</span>
              <input
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="input text-sm"
                maxLength={40}
                placeholder="Ex: Kinshasa"
              />
            </label>
          </div>
        )}

        <label className="block">
          <span className="label">{L('Adresse email', 'Email address', 'Barua pepe', 'Email')}</span>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="ton.email@gmail.com"
            className="input text-sm"
            required
            autoComplete="email"
          />
        </label>

        {mode !== 'reset' && (
          <div>
            <label className="block">
              <span className="label">{L('Mot de passe', 'Password', 'Nenosiri', 'Mot de passe')}</span>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder={
                    mode === 'signup'
                      ? L('8 caractères minimum', '8 characters minimum', 'Herufi 8 au zaidi', 'Bilembo 8 na likolo')
                      : '••••••••'
                  }
                  className="input pr-11 text-sm"
                  required
                  minLength={mode === 'signup' ? 8 : undefined}
                  autoComplete={mode === 'signup' ? 'new-password' : 'current-password'}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-muted hover:text-ink transition p-1"
                  aria-label={showPassword ? 'Masquer' : 'Afficher'}
                >
                  {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                </button>
              </div>
            </label>

            {mode === 'signin' && (
              <div className="mt-1.5 text-right">
                <button
                  type="button"
                  onClick={() => switchTo('reset')}
                  className="text-xs font-semibold text-muted underline-offset-2 hover:text-gold hover:underline"
                >
                  {L('Mot de passe oublié ?', 'Forgot password?', 'Umesahau nenosiri?', 'Obosani mot de passe?')}
                </button>
              </div>
            )}
          </div>
        )}

        {mode === 'signup' && (
          <p className="text-[11px] leading-snug text-muted">
            {L('En créant un compte, tu acceptes les', 'By creating an account, you accept the')}{' '}
            <a href={LEGAL_LINKS.terms} target="_blank" rel="noopener" className="font-bold text-gold underline">
              {L("conditions d'utilisation", 'terms of use')}
            </a>{' '}
            {L('et la', 'and the')}{' '}
            <a href={LEGAL_LINKS.privacy} target="_blank" rel="noopener" className="font-bold text-gold underline">
              {L('politique de confidentialité', 'privacy policy')}
            </a>
            .
          </p>
        )}

        {message && (
          <p className={`rounded-2xl p-3 text-xs font-semibold ${message.error ? 'bg-coral/15 text-coral' : 'bg-emerald/15 text-emerald'}`}>
            {message.text}
          </p>
        )}

        <button
          type="submit"
          disabled={busy}
          className="btn-primary w-full py-3.5 text-sm font-extrabold shadow-md flex items-center justify-center gap-2"
        >
          {busy && <Loader2 size={18} className="animate-spin" />}
          {mode === 'reset' ? (
            L('Envoyer le lien de réinitialisation', 'Send reset link', 'Tuma kiungo cha nenosiri', 'Tinda nsinga ya mot de passe')
          ) : mode === 'signup' ? (
            <>
              {L('Créer mon compte gratuit', 'Create my free account', 'Fungua akaunti ya bure', 'Fongola kónti ya ofele')} · +{SIGNUP_BONUS} <Gift size={16} />
            </>
          ) : (
            TITLES[mode]
          )}
        </button>

        {mode === 'signup' && (
          <p className="flex items-center justify-center gap-1.5 pt-1 text-center text-[11px] text-muted">
            <ShieldCheck size={14} className="text-emerald" />
            <span>
              {L(
                '100% gratuit · Aucune carte bancaire requise',
                '100% free · No credit card required',
                'Bure 100% · Hakuna kadi inayohitajika',
                'Ofele 100% · Kozanga karte ya mbongo',
              )}
            </span>
          </p>
        )}
      </form>

      <div className="mt-4 border-t border-line/50 pt-3 text-center">
        <button
          onClick={() => switchTo(mode === 'signup' ? 'signin' : 'signup')}
          className="text-xs font-bold text-gold transition hover:underline"
        >
          {mode === 'signup'
            ? L('Déjà un compte ? Se connecter', 'Already have an account? Log in', 'Tayari unayo akaunti? Ingia', 'Osilá kozala na kónti? Kokɔta')
            : L('Nouveau sur KaziBoss ? Créer un compte gratuit', 'New to KaziBoss? Create free account', 'Mgeni KaziBoss? Fungua akaunti ya bure', 'Moyei ya sika na KaziBoss? Fongola kónti ya ofele')}
        </button>
      </div>
    </Sheet>
  );
}

/** Logo « G » de Google (couleurs officielles). */
function GoogleIcon() {
  return (
    <svg viewBox="0 0 48 48" width="18" height="18" aria-hidden="true" className="shrink-0">
      <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z" />
      <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
      <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z" />
      <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z" />
    </svg>
  );
}
