import { motion } from 'framer-motion';
import { CalendarDays, Cloud, Gift, Play, Zap } from 'lucide-react';
import { useEffect, useState } from 'react';
import { getSector, isSectorUnlocked, sectorUnlockKey } from '../../config/sectors';
import { ENERGY_REFILL_AMOUNT, SIGNUP_BONUS } from '../../config/shop';
import { openAuth } from '../../lib/ui';
import WelcomeHero from './WelcomeHero';
import {
  MAX_DAYS,
  NEW_RUN,
  SECOND_CHANCE_COST,
  advance,
  applyBoost,
  computeScore,
  getCard,
  newlyLowGauges,
  resolveChoice,
  secondChance,
  startRun,
  type RunState,
} from '../../lib/game';
import { playAlert, playChime, playGameOver, playSuccess } from '../../lib/sound';
import { loadJSON, saveJSON, todayISO } from '../../lib/storage';
import { isSupabaseConfigured } from '../../lib/supabase';
import { usePlayer } from '../../state/PlayerContext';
import type { Effects, SectorId } from '../../types';
import EndScreen from './EndScreen';
import GaugeBar from './GaugeBar';
import OutcomePanel from './OutcomePanel';
import ScenarioSwipe from './ScenarioSwipe';
import SectorPicker from './SectorPicker';
import { L, usd } from '../../i18n';

function loadRun(): RunState {
  const r = loadJSON<RunState>('run', NEW_RUN);
  // Partie corrompue ou carte supprimée du contenu : on repart proprement.
  if (!r || !r.gauges || (r.status === 'playing' && !getCard(r.cardId))) return NEW_RUN;
  return r;
}

export default function PlayTab() {
  const { profile, update, reward, spendCoins, recordActivity, hasPack, notify, user, shareInvite, maybePromptSave } = usePlayer();
  const [run, setRun] = useState<RunState>(loadRun);
  const [previewChoice, setPreviewChoice] = useState<'a' | 'b' | null>(null);
  const [savedSector, setSector] = useState<SectorId | null>(() => loadJSON<SectorId | null>('sector', null));
  const packs = profile.unlockedPacks;
  const card = getCard(run.cardId);
  // Un secteur sauvegardé mais plus accessible (ex. déconnexion d'un compte avec pack) retombe sur la boutique.
  const sector = savedSector && isSectorUnlocked(profile, savedSector) ? savedSector : null;
  const runSector = getSector(run.sector);

  useEffect(() => saveJSON('run', run), [run]);
  useEffect(() => saveJSON('sector', savedSector), [savedSector]);

  const begin = () => {
    setRun(startRun(packs, sector));
    setPreviewChoice(null);
  };

  const unlockSector = (id: SectorId) => {
    const def = getSector(id);
    if (!def || !spendCoins(def.coinPrice)) return;
    update((p) => ({ ...p, coinUnlocks: [...p.coinUnlocks, sectorUnlockKey(id)] }));
    setSector(id);
    notify(`${def.emoji} ${L('Secteur débloqué :', 'Sector unlocked:')} ${def.name}`, 'gold');
  };

  const choose = (c: 'a' | 'b') => {
    const next = resolveChoice(run, c);
    const res = next.lastResult!;
    if (!res.failed.length && newlyLowGauges(run.gauges, next.gauges).length) playAlert();
    else if (res.coins > 0) playChime();
    setRun(next);
    setPreviewChoice(null);
    reward(res.xp, res.coins);
    recordActivity();
    update((p) => ({
      ...p,
      stats: {
        ...p.stats,
        decisions: p.stats.decisions + 1,
        bestDay: Math.max(p.stats.bestDay, res.failed.length ? run.day - 1 : run.day),
        bestCash: Math.max(p.stats.bestCash, Math.round(next.gauges.cash)),
        bestReputation: Math.max(p.stats.bestReputation, next.gauges.reputation),
      },
    }));
  };

  const proceed = () => {
    const next = advance(run, packs);
    if (next.status === 'gameover' || next.status === 'victory') {
      const won = next.status === 'victory';
      const score = computeScore(next);
      if (won) playSuccess();
      else playGameOver();
      if (won) reward(100, 50);
      update((p) => ({
        ...p,
        stats: {
          ...p.stats,
          runsPlayed: p.stats.runsPlayed + 1,
          runsWon: p.stats.runsWon + (won ? 1 : 0),
          bestScore: Math.max(p.stats.bestScore, score),
        },
      }));
      maybePromptSave();
    }
    setRun(next);
  };

  const handleSecondChance = () => {
    const unlimited = hasPack('unlimited_lives');
    if (!unlimited && !spendCoins(SECOND_CHANCE_COST)) return;
    // La partie avait été comptée comme terminée : on annule ce décompte.
    update((p) => ({ ...p, stats: { ...p.stats, runsPlayed: Math.max(0, p.stats.runsPlayed - 1) } }));
    setRun(secondChance(run, packs));
    notify(L('❤️ Seconde chance ! Ne refais pas la même erreur.', "❤️ Second chance! Don't make the same mistake again."), 'success');
  };

  const handleEnergyRefill = () => {
    if (profile.energyRefills <= 0) return;
    update((p) => ({ ...p, energyRefills: p.energyRefills - 1 }));
    setRun((r) => applyBoost(r, { energy: ENERGY_REFILL_AMOUNT }));
    notify(`⚡ +${ENERGY_REFILL_AMOUNT} ${L('énergie', 'energy')}`, 'success');
  };

  const preview: Effects | null = card && previewChoice ? card[previewChoice].effects : null;

  // ───────── Intro ─────────
  if (run.status === 'intro') {
    // Visiteur non connecté : écran d'accueil et d'onboarding haute conversion
    if (!user) {
      return (
        <WelcomeHero
          onSignup={() => openAuth('default', 'signup')}
          onLogin={() => openAuth('default', 'signin')}
          onStartDemo={begin}
        />
      );
    }

    return (
      <div className="flex flex-col gap-4">
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="card overflow-hidden">
          <div className="bg-gradient-to-br from-gold/20 via-transparent to-emerald/10 p-5">
            <p className="text-xs font-extrabold uppercase tracking-widest text-gold">{L('Simulation terrain', 'Field simulation')}</p>
            <h1 className="mt-2 text-2xl font-extrabold leading-tight">
              {L('30 jours pour devenir', '30 days to become')} <span className="text-gold">KaziBoss</span>
            </h1>
            <p className="mt-2 text-sm text-ink/80">
              {L('Tu ouvres ta boutique avec', 'You open your shop with')} <b>{usd(100)}</b>.{' '}
              {L(
                'Chaque jour, une décision pour faire prospérer ta boutique et garder tes 4 jauges saines.',
                'One decision each day to grow your shop and keep your 4 gauges healthy.',
              )}
            </p>
          </div>
          <div className="px-5 pb-4">
            <GaugeBar gauges={NEW_RUN.gauges} />
          </div>
        </motion.div>

        {profile.stats.bestScore > 0 && (
          <p className="text-center text-xs font-semibold text-muted">
            {L('Meilleur score :', 'Best score:')} <b className="text-gold">{profile.stats.bestScore}</b> · {L('Meilleure journée : J', 'Best day: D')}
            {profile.stats.bestDay}
          </p>
        )}

        <button onClick={begin} className="btn-primary py-4 text-base font-black shadow-lg shadow-gold/25 flex items-center justify-center gap-2">
          <Play size={20} className="fill-slate-900" />
          <span>{sector ? `${L('Lancer :', 'Start:')} ${getSector(sector)?.name}` : L('Ouvrir ma boutique (Jour 1)', 'Open my shop (Day 1)')}</span>
        </button>

        <SectorPicker selected={sector} onSelect={setSector} onUnlock={unlockSector} />

        {isSupabaseConfigured && !user && (
          <button
            onClick={() => openAuth('save', 'signup')}
            className="flex items-center justify-between gap-3 rounded-2xl border border-gold/40 bg-gold/10 p-3.5 text-left text-xs transition hover:bg-gold/15"
          >
            <div className="flex items-start gap-2.5">
              <Cloud size={18} className="mt-0.5 shrink-0 text-gold" />
              <div>
                <b className="block text-sm text-ink">
                  {L('Sauvegarde ta progression', 'Save your progress', 'Hifadhi maendeleo yako', 'Bomba bokoli na yo')} · +{SIGNUP_BONUS} KaziCoins 🎁
                </b>
                <span className="text-ink/80 text-[11px]">
                  {L(
                    'Crée ton compte gratuit en 1 clic pour retrouver tes scores sur tous tes appareils.',
                    'Create your free account in 1 click to access your score on all devices.',
                    'Fungua akaunti ya bure kwa mbofyo 1.',
                    'Fongola kónti ya ofele na kofina 1.',
                  )}
                </span>
              </div>
            </div>
            <span className="btn-primary py-1.5 px-3 text-xs shrink-0 font-extrabold">
              {L("S'inscrire", 'Sign up', 'Kujisajili', 'Komikoma')}
            </span>
          </button>
        )}
      </div>
    );
  }

  // ───────── Fin de partie ─────────
  if (run.status === 'gameover' || run.status === 'victory') {
    return (
      <EndScreen
        run={run}
        runsPlayed={profile.stats.runsPlayed}
        unlimitedLives={hasPack('unlimited_lives')}
        hasAgri={hasPack('agri_import')}
        coins={profile.kazicoins}
        onReplay={begin}
        onSecondChance={handleSecondChance}
        onShare={(score) => void shareInvite(score)}
        shareBonusAvailable={profile.lastShareDate !== todayISO()}
      />
    );
  }

  // ───────── Partie en cours ─────────
  return (
    <div className="flex flex-col gap-4 short:gap-2.5">
      {/* Incitation douce et non-intrusive à l'inscription en mode démo / invité */}
      {!user && (
        <div className="flex items-center justify-between gap-2.5 rounded-2xl border border-gold/40 bg-gold/10 px-3.5 py-2 text-xs">
          <div className="min-w-0 flex items-center gap-2">
            <Gift size={16} className="text-gold shrink-0" />
            <p className="truncate text-[11px] font-semibold text-ink/90">
              <b className="text-gold">+{SIGNUP_BONUS} KaziCoins</b>{' '}
              {L('à la création de ton compte', 'on account creation', 'unapofungua akaunti', 'ntango ofongoli kónti')}
            </p>
          </div>
          <button
            onClick={() => openAuth('save', 'signup')}
            className="btn-primary rounded-xl px-2.5 py-1 text-[11px] font-extrabold shrink-0 shadow-sm"
          >
            {L("M'inscrire", 'Sign up', 'Kujisajili', 'Komikoma')}
          </button>
        </div>
      )}

      <div className="flex items-center justify-between">
        <p className="flex items-center gap-2 text-sm font-extrabold">
          <CalendarDays size={16} className="text-gold" /> {L('Jour', 'Day')} {run.day}
          <span className="text-muted">/ {MAX_DAYS}</span>
          {runSector && (
            <span className="chip text-[11px]" title={runSector.name}>
              {runSector.emoji} {runSector.name.split(' ')[0]}
            </span>
          )}
        </p>
        {run.status === 'playing' && profile.energyRefills > 0 && run.gauges.energy < 100 && (
          <button onClick={handleEnergyRefill} className="chip text-gold hover:bg-surface-2">
            <Zap size={13} className="fill-gold" /> {L('Recharge', 'Refill')} ({profile.energyRefills})
          </button>
        )}
      </div>
      <div className="h-1.5 overflow-hidden rounded-full bg-surface-2">
        <motion.div className="h-full rounded-full bg-gold" animate={{ width: `${(run.day / MAX_DAYS) * 100}%` }} />
      </div>

      <GaugeBar gauges={run.gauges} preview={run.status === 'playing' ? preview : null} delta={run.status === 'outcome' ? run.lastResult?.delta : null} />

      {/* Pas d'AnimatePresence ici : la carte s'en va déjà toute seule en glissant et chaque
          panneau anime sa propre entrée. Avec AnimatePresence mode="wait", la fin de l'animation
          de sortie n'était parfois jamais signalée : écran vide jusqu'au changement d'onglet. */}
      {run.status === 'playing' && card && (
        <ScenarioSwipe key={card.id} card={card} onChoose={choose} onPreview={setPreviewChoice} />
      )}
      {run.status === 'outcome' && <OutcomePanel key={`outcome-${run.day}`} run={run} onContinue={proceed} />}
    </div>
  );
}
