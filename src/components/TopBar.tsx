import { Coins, Flame, Globe, Sparkles, Volume2, VolumeX } from 'lucide-react';
import { useEffect, useState } from 'react';
import Sheet from './Sheet';
import { displayStreak, levelInfo } from '../lib/progress';
import { isSoundOn, onSoundChange, playChime, setSoundOn } from '../lib/sound';
import { openAuth } from '../lib/ui';
import { usePlayer } from '../state/PlayerContext';
import { L, LANG, LANGUAGES, setLang } from '../i18n';

export default function TopBar({ onOpenProfile }: { onOpenProfile: () => void }) {
  const { profile, user } = usePlayer();
  const lvl = levelInfo(profile.xp);
  const streak = displayStreak(profile);
  const [sound, setSound] = useState(isSoundOn);
  const [langSheetOpen, setLangSheetOpen] = useState(false);

  useEffect(() => onSoundChange(setSound), []);

  const toggleSound = () => {
    const next = !sound;
    setSoundOn(next);
    if (next) playChime();
  };

  const currentLang = LANGUAGES.find((l) => l.id === LANG) ?? LANGUAGES[0];

  return (
    <>
      <header className="pt-safe sticky top-0 z-20 bg-bg/90 px-3 sm:px-4 pb-2 backdrop-blur-lg border-b border-line/30">
        <div className="flex items-center justify-between gap-1.5 sm:gap-2 pt-1">
          {/* Logo & Marque */}
          <div className="flex min-w-0 items-center gap-2 sm:gap-2.5">
            <img src="/icons/icon.svg" alt="KaziBoss" className="h-8 w-8 sm:h-9 sm:w-9 shrink-0 rounded-xl shadow-sm" />
            <div className="min-w-0 leading-tight">
              <p className="text-base sm:text-lg font-extrabold tracking-tight">
                Kazi<span className="text-gold">Boss</span>
              </p>
              {user ? (
                <p className="truncate text-[10px] sm:text-[11px] font-semibold text-muted" title={lvl.title}>
                  {L('Niv.', 'Lvl', 'Kiwango', 'Etando')} {lvl.level} · {lvl.title}
                </p>
              ) : (
                <p className="hidden sm:flex items-center gap-1 text-[11px] font-bold text-emerald truncate">
                  <Sparkles size={11} className="shrink-0" /> {L('Apprendre & Gérer', 'Learn & Manage', 'Jifunze & Simamia', 'Yekola & Tambwisa')}
                </p>
              )}
            </div>
          </div>

          {/* Actions Droite */}
          <div className="flex shrink-0 items-center gap-1 sm:gap-1.5">
            {/* Bouton de langue ultra-compact et responsive */}
            <button
              onClick={() => setLangSheetOpen(true)}
              className="flex items-center gap-1 rounded-full border border-line/60 bg-surface-2/60 px-2.5 py-1 text-xs font-bold text-ink transition hover:bg-surface-2 active:scale-95"
              aria-label={L('Changer de langue', 'Change language', 'Badilisha lugha', 'Bongola lokóta')}
              title={L('Langue', 'Language', 'Lugha', 'Lokóta')}
            >
              <Globe size={13} className="text-gold shrink-0" />
              <span className="text-[11px] font-extrabold">{currentLang.code}</span>
            </button>

            {/* Toggle Son */}
            <button
              onClick={toggleSound}
              className="rounded-full p-1.5 text-muted transition hover:bg-surface-2 hover:text-ink active:scale-95"
              aria-label={sound ? L('Couper le son', 'Mute sound', 'Zima sauti', 'Boma mongongo') : L('Activer le son', 'Turn sound on', 'Washa sauti', 'Pela mongongo')}
              aria-pressed={sound}
            >
              {sound ? <Volume2 size={16} /> : <VolumeX size={16} />}
            </button>

            {/* Utilisateur connecté ou Visiteur */}
            {user ? (
              <button onClick={onOpenProfile} className="flex items-center gap-1 sm:gap-1.5" aria-label={L('Voir le profil', 'View profile', 'Tazama akaunti', 'Tala profile')}>
                <span className={`chip text-[11px] px-2 py-1 ${streak > 0 ? 'text-gold' : 'text-muted'}`}>
                  <Flame size={13} className={streak > 0 ? 'fill-gold' : ''} /> {streak}
                </span>
                <span className="chip text-[11px] px-2 py-1 text-gold">
                  <Coins size={13} /> {profile.kazicoins}
                </span>
              </button>
            ) : (
              <div className="flex items-center gap-1">
                <button
                  onClick={() => openAuth('default', 'signin')}
                  className="rounded-xl px-2.5 py-1.5 text-xs font-bold text-muted transition hover:bg-surface-2 hover:text-ink"
                >
                  {L('Connexion', 'Log in', 'Kuingia', 'Kokɔta')}
                </button>
                <button
                  onClick={() => openAuth('default', 'signup')}
                  className="btn-primary hidden sm:inline-flex rounded-xl px-3 py-1.5 text-xs font-extrabold shadow-sm"
                >
                  {L("S'inscrire", 'Sign up', 'Kujisajili', 'Komikoma')}
                </button>
              </div>
            )}
          </div>
        </div>

        {user && (
          <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-surface-2">
            <div className="h-full rounded-full bg-gradient-to-r from-gold to-emerald transition-all duration-700" style={{ width: `${Math.round(lvl.progress * 100)}%` }} />
          </div>
        )}
      </header>

      {/* Modal / Bottom Sheet responsive pour le choix de la langue */}
      <Sheet
        open={langSheetOpen}
        onClose={() => setLangSheetOpen(false)}
        title={L('Langue de l’application', 'App language', 'Lugha ya programu', 'Lokóta ya appli')}
      >
        <div className="space-y-3 py-1">
          <p className="text-xs text-muted leading-relaxed">
            {L(
              'Choisis ta langue préférée pour naviguer, jouer et apprendre.',
              'Choose your preferred language to browse, play, and learn.',
              'Chagua lugha unayopendelea kucheza na kujifunza.',
              'Pona lokóta olingi mpo na kosakana mpe koyekola.',
            )}
          </p>

          <div className="space-y-2 pt-1">
            {LANGUAGES.map((l) => {
              const active = LANG === l.id;
              return (
                <button
                  key={l.id}
                  onClick={() => {
                    setLangSheetOpen(false);
                    setLang(l.id);
                  }}
                  className={`flex w-full items-center justify-between rounded-2xl p-3.5 text-left transition border active:scale-[0.99] ${
                    active
                      ? 'border-gold bg-gold/15 text-gold shadow-sm'
                      : 'border-line/70 bg-surface-2/40 text-ink hover:bg-surface-2'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-2xl shrink-0">{l.flag}</span>
                    <div className="min-w-0">
                      <p className="text-sm font-extrabold text-ink leading-tight">
                        {l.nativeName}
                      </p>
                      <p className="text-[11px] text-muted mt-0.5 truncate">
                        {l.id === 'fr' && L('Langue principale par défaut', 'Default primary language', 'Lugha kuu ya msingi', 'Lokóta ya liboso')}
                        {l.id === 'sw' && L('RDC Est & Afrique de l’Est', 'Eastern DRC & East Africa', 'Kongo Mashariki & Afrika Mashariki', 'Congo ya Ést')}
                        {l.id === 'ln' && L('Kinshasa & Congo Ouest', 'Kinshasa & Western Congo', 'Kinshasa & Kongo Magharibi', 'Kinshasa & Congo ya Wɛsti')}
                        {l.id === 'en' && L('International & anglophone', 'International & Anglophone', 'Kimataifa', 'Mabele mobimba')}
                      </p>
                    </div>
                  </div>
                  {active && (
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gold text-slate-900 text-xs font-black">
                      ✓
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </Sheet>
    </>
  );
}
