import { motion } from 'framer-motion';
import {
  ArrowRight,
  CheckCircle2,
  Gift,
  Lightbulb,
  Play,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Wallet,
  WifiOff,
  XCircle,
} from 'lucide-react';
import { useState } from 'react';
import { L } from '../../i18n';
import { SIGNUP_BONUS } from '../../config/shop';

interface WelcomeHeroProps {
  onSignup: () => void;
  onLogin: () => void;
  onStartDemo: () => void;
}

export default function WelcomeHero({ onSignup, onLogin, onStartDemo }: WelcomeHeroProps) {
  const [demoChoice, setDemoChoice] = useState<'a' | 'b' | null>(null);

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.22 }}
      className="flex flex-col gap-4 pb-6"
    >
      {/* ─── Hero Principal : Le Défi KaziBoss ─── */}
      <section className="card overflow-hidden border-gold/40 bg-gradient-to-b from-surface via-surface to-surface-2/40 shadow-xl">
        <div className="p-5 pt-6 text-center">
          {/* Badge haut de page */}
          <div className="inline-flex items-center gap-1.5 rounded-full border border-gold/40 bg-gold/10 px-3 py-1 text-xs font-bold text-gold">
            <Sparkles size={13} className="fill-gold" />
            <span>
              {L(
                'Le Jeu de Décisions Commerciales',
                'The Business Decision Game',
                'Mchezo wa Maamuzi ya Biashara',
                'Lisano ya Mikano ya Mombongo',
              )}
            </span>
          </div>

          {/* Titre percutant & direct */}
          <h1 className="mt-3 text-2xl font-black leading-tight tracking-tight sm:text-3xl">
            {L('Sauras-tu faire tourner ta boutique', 'Can you run your shop for', 'Je, utaweza kuendesha duka lako', 'Okokoka kotambwisa magazi na yo')}{' '}
            <span className="text-gold">30 {L('jours', 'days', 'siku', 'mikolo')}</span>{' '}
            {L('sans faillite ?', 'without going broke?', 'bila kufilisika?', 'kozanga kokwisa yango?')}
          </h1>

          {/* Le Pitch en 1 phrase claire */}
          <p className="mt-2.5 text-sm leading-relaxed text-ink/85">
            {L(
              'Tu commences avec 100 $ en caisse. Chaque jour, une vraie situation de commerce te pose une question. 2 choix. Vois tout de suite si tu gagnes ou si tu coules !',
              'You start with $100 cash. Every day, a real market dilemma gives you 2 choices. See right away if you profit or go bust!',
              'Unaanza na $100 taslimu. Kila siku swali la duka linakupa chaguo 2. Ona mara moja ikiwa unapata faida au unaanguka!',
              'Obandi na 100 $ na kiti. Mokolo na mokolo motuna ya zando epesi yo maponami 2. Mona noki soki ozwi matabisi to okwi!',
            )}
          </p>

          {/* Gros Bouton d'action immédiate : Jouer en 1 clic */}
          <div className="mt-5 flex flex-col gap-2.5">
            <button
              onClick={onStartDemo}
              className="btn-primary w-full py-4 text-base font-black shadow-lg shadow-gold/25 flex items-center justify-center gap-2 transition hover:brightness-105 active:scale-[0.98]"
            >
              <Play size={20} className="fill-slate-900 text-slate-900" />
              <span>
                {L(
                  'Commencer la partie (Jour 1 · Gratuit)',
                  'Start the game (Day 1 · Free)',
                  'Anza mchezo (Siku 1 · Bure)',
                  'Banda lisano (Mokolo 1 · Ofele)',
                )}
              </span>
            </button>

            <div className="flex items-center justify-center gap-4 pt-1 text-xs text-muted">
              <button
                onClick={onSignup}
                className="font-bold text-ink underline-offset-4 hover:underline flex items-center gap-1"
              >
                <Gift size={13} className="text-gold" />
                <span>{L(`S'inscrire (+${SIGNUP_BONUS} KaziCoins)`, `Sign up (+${SIGNUP_BONUS} coins)`, `Kujisajili (+${SIGNUP_BONUS} sarafu)`, `Komikoma (+${SIGNUP_BONUS} KaziCoins)`)}</span>
              </button>
              <span>·</span>
              <button
                onClick={onLogin}
                className="font-bold text-gold underline-offset-4 hover:underline"
              >
                {L('Déjà inscrit ? Se connecter', 'Already registered? Log in', 'Tayari una akaunti? Ingia', 'Osilá komikoma? Kokɔta')}
              </button>
            </div>
          </div>
        </div>

        {/* ─── Barre de Réassurance ─── */}
        <div className="grid grid-cols-3 border-t border-line/60 bg-surface-2/40 px-3 py-2.5 text-center text-[11px]">
          <div className="flex flex-col items-center">
            <ShieldCheck size={16} className="text-emerald" />
            <span className="mt-0.5 font-extrabold text-ink">{L('100% Gratuit', '100% Free', 'Bure 100%', 'Ofele 100%')}</span>
            <span className="text-[10px] text-muted">{L('Sans CB', 'No card', 'Bila kadi', 'Kozanga karte')}</span>
          </div>
          <div className="flex flex-col items-center border-x border-line/50">
            <WifiOff size={16} className="text-sky" />
            <span className="mt-0.5 font-extrabold text-ink">{L('Hors-ligne', 'Offline', 'Bila mtandao', 'Kozanga neti')}</span>
            <span className="text-[10px] text-muted">{L('Zéro data', 'Zero data', 'Bila data', 'Megas te')}</span>
          </div>
          <div className="flex flex-col items-center">
            <Wallet size={16} className="text-gold" />
            <span className="mt-0.5 font-extrabold text-ink">{L('Zéro Risque', 'Zero Risk', 'Bila hatari', 'Kozanga likama')}</span>
            <span className="text-[10px] text-muted">{L('Argent fictif', 'Play money', 'Pesa ya mchezo', 'Mbongo ya lisano')}</span>
          </div>
        </div>
      </section>

      {/* ─── Démo Interactive : "Comprends en 5 secondes" ─── */}
      <section className="card p-4 border border-line">
        <div className="flex items-center justify-between">
          <p className="text-xs font-black uppercase tracking-wider text-gold flex items-center gap-1.5">
            <Play size={12} className="fill-gold" />
            {L('Exemple de question en direct', 'Live sample question', 'Mfano wa swali moja kwa moja', 'Ndakisa ya motuna ya mbalamoko')}
          </p>
          {demoChoice && (
            <button
              onClick={() => setDemoChoice(null)}
              className="text-[11px] font-bold text-muted hover:text-ink flex items-center gap-1"
            >
              <RotateCcw size={11} /> {L('Recommencer', 'Reset', 'Rudia', 'Zongela')}
            </button>
          )}
        </div>

        <div className="mt-3 rounded-2xl bg-surface-2/60 p-3.5 border border-line/50">
          <div className="flex items-center gap-2.5">
            <span className="text-2xl">👵</span>
            <div>
              <p className="text-xs font-black text-ink">Maman Sarah · {L('Cliente du quartier', 'Neighbourhood customer', 'Mteja wa mtaani', 'Mokiliya ya quartier')}</p>
              <p className="text-[11px] text-muted">{L('Dilemme de crédit client', 'Customer credit dilemma', 'Deni la mteja', 'Likambo ya nyongo')}</p>
            </div>
          </div>

          <p className="mt-2.5 text-xs sm:text-sm font-semibold italic text-ink/90">
            {L(
              '« Mon fils est malade, donne-moi le sac de riz de 30 $ à crédit, je te paie samedi quand mon mari rentre. »',
              '“My son is sick, give me the $30 bag of rice on credit, I will pay you Saturday when my husband gets back.”',
              '“Mwanangu anaumwa, nipe mfuko wa mchele wa $30 kwa mkopo, nitakulipa Jumamosi mume wangu akirudi.”',
              '« Mwana na ngai azali na maladi, pesa ngai saki ya loso ya 30 $ na nyongo, nakofuta yo pposo ntango mobali na ngai akozonga. »',
            )}
          </p>
        </div>

        {/* Choix A et B */}
        <div className="mt-3 grid grid-cols-2 gap-2">
          <button
            onClick={() => setDemoChoice('a')}
            className={`rounded-2xl border-2 p-2.5 text-left text-xs font-bold transition active:scale-[0.98] ${
              demoChoice === 'a'
                ? 'border-coral bg-coral/15 text-coral'
                : 'border-line bg-surface hover:border-gold/50 text-ink'
            }`}
          >
            <span className="block text-[10px] font-extrabold uppercase text-coral">Choix A</span>
            <span className="leading-snug">{L('Accorder le crédit (30 $)', 'Give credit ($30)', 'Mpe mkopo ($30)', 'Pesa nyongo (30 $)')}</span>
          </button>

          <button
            onClick={() => setDemoChoice('b')}
            className={`rounded-2xl border-2 p-2.5 text-left text-xs font-bold transition active:scale-[0.98] ${
              demoChoice === 'b'
                ? 'border-emerald bg-emerald/15 text-emerald'
                : 'border-line bg-surface hover:border-emerald/50 text-ink'
            }`}
          >
            <span className="block text-[10px] font-extrabold uppercase text-emerald">Choix B</span>
            <span className="leading-snug">{L('Refuser & proposer 1 kg au comptant', 'Refuse & offer 1 kg cash', 'Kataa & uza kilo 1 taslimu', 'Boya & teka kilo 1 na mbongo')}</span>
          </button>
        </div>

        {/* Résultat immédiat du choix testé */}
        {demoChoice && (
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            className={`mt-3 rounded-2xl p-3 text-xs ${
              demoChoice === 'a'
                ? 'border border-coral/30 bg-coral/10 text-ink'
                : 'border border-emerald/30 bg-emerald/10 text-ink'
            }`}
          >
            <div className="flex items-center gap-1.5 font-black">
              {demoChoice === 'a' ? (
                <>
                  <XCircle size={15} className="text-coral shrink-0" />
                  <span className="text-coral">{L('Mauvais choix ! −30 $ en caisse', 'Bad choice! −$30 cash', 'Uamuzi mbaya! −$30 kashani', 'Mokanisi mabe! −30 $ na kiti')}</span>
                </>
              ) : (
                <>
                  <CheckCircle2 size={15} className="text-emerald shrink-0" />
                  <span className="text-emerald">{L('Excellent choix ! Caisse protégée & +3 $', 'Great choice! Cash safe & +$3', 'Uamuzi mzuri! Pesa salama & +$3', 'Mokanisi malamu! Mbongo ebatelami & +3 $')}</span>
                </>
              )}
            </div>

            <p className="mt-1 text-[11px] leading-relaxed text-ink/80">
              {demoChoice === 'a'
                ? L(
                    'Samedi arrive, le mari n’a pas été payé. Tu as un trou de 30 $ et tu ne peux plus réapprovisionner ton stock !',
                    'Saturday arrives, the husband wasn’t paid. You have a $30 cash hole and can no longer restock!',
                    'Jumamosi inafika, mume hajalipwa. Una pengo la $30 na huwezi kununua bidhaa mpya!',
                    'Mposo ekómi, mobali azwi mbongo te. Ozali na putulu ya 30 $ mpe okoki lisusu kosomba biloko te!',
                  )
                : L(
                    'La cliente a acheté 1 kg avec sa monnaie du jour. Tu as gardé ta caisse saine sans perdre la cliente !',
                    'The customer bought 1 kg with the cash she had. You kept your cash healthy without losing the customer!',
                    'Mteja alinunua kilo 1 kwa pesa aliyokuwa nayo. Umelinda pesa zako bila kupoteza mteja!',
                    'Mokiliya asombaki kilo 1 na mbongo oyo azalaki na yango. Obateli kiti na yo kozanga kobungisa mokiliya!',
                  )}
            </p>

            <div className="mt-2 flex items-center gap-1 text-[11px] font-extrabold text-gold">
              <Lightbulb size={13} className="shrink-0" />
              <span>
                {L(
                  'Leçon : Ne vide jamais ta caisse pour un crédit informel.',
                  'Lesson: Never empty your cash drawer for informal credit.',
                  'Somo: Usitoe pesa zote za duka kwa madeni ya mdomo.',
                  'Liteya: Kobimisa mbongo nyonso ya kiti mpo na nyongo te.',
                )}
              </span>
            </div>

            <button
              onClick={onStartDemo}
              className="btn-primary mt-3 w-full py-2.5 text-xs font-black flex items-center justify-center gap-1.5 shadow-sm"
            >
              <span>{L('Lancer ma vraie boutique (Jour 1)', 'Launch my real shop (Day 1)', 'Fungua duka langu (Siku 1)', 'Fongola magazi na ngai (Mokolo 1)')}</span>
              <ArrowRight size={14} />
            </button>
          </motion.div>
        )}
      </section>

      {/* ─── Les 3 Règles du Jeu (Clarté Totale) ─── */}
      <section className="card p-4 space-y-3">
        <h2 className="text-xs font-black uppercase tracking-wider text-muted">
          {L('Comment jouer en 3 règles simples', 'How to play in 3 simple rules', 'Jinsi ya kucheza kwa kanuni 3', 'Ndenge ya kosakana na mibeko 3')}
        </h2>

        <div className="space-y-2.5 text-xs">
          <div className="flex items-start gap-2.5">
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gold/20 text-xs font-black text-gold">1</span>
            <div>
              <b className="text-ink">{L('Protège ta Caisse :', 'Protect your Cash:', 'Linda Pesa zako:', 'Batela Kiti na yo:')}</b>{' '}
              <span className="text-ink/80">
                {L(
                  'Tu démarres avec 100 $. Si ta caisse tombe à 0 $, c’est la faillite immédiate !',
                  'You start with $100. If cash hits $0, you go bankrupt immediately!',
                  'Unaanza na $100. Pesa zikifika $0, umefilisika!',
                  'Obandi na 100 $. Soki mbongo ekómi 0 $, magazi ekufi!',
                )}
              </span>
            </div>
          </div>

          <div className="flex items-start gap-2.5">
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-sky/20 text-xs font-black text-sky">2</span>
            <div>
              <b className="text-ink">{L('Équilibre Stock & Clients :', 'Balance Stock & Clients:', 'Sawazisha Bidhaa & Wateja:', 'Bongisa Biloko & Bakiliya:')}</b>{' '}
              <span className="text-ink/80">
                {L(
                  'Sans marchandise, pas de ventes. Sans clients satisfaits, pas de chiffre d’affaires.',
                  'No goods means no sales. Unhappy customers mean zero revenue.',
                  'Bila bidhaa hakuna mauzo. Bila wateja hakuna mapato.',
                  'Biloko te, teka te. Bakiliya te, mbongo te.',
                )}
              </span>
            </div>
          </div>

          <div className="flex items-start gap-2.5">
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald/20 text-xs font-black text-emerald">3</span>
            <div>
              <b className="text-ink">{L('Apprends sans risque :', 'Learn risk-free:', 'Jifunze bila hasara:', 'Yekola kozanga kobungisa:')}</b>{' '}
              <span className="text-ink/80">
                {L(
                  'Chaque question te donne une vraie astuce de commerçant à appliquer dans ta vie.',
                  'Every question gives you a real shop owner tip to apply in real life.',
                  'Kila swali linakufundisha mbinu halisi ya biashara.',
                  'Motuna mokomoko epesaka yo mayele ya solo ya mombongo.',
                )}
              </span>
            </div>
          </div>
        </div>
      </section>
    </motion.div>
  );
}
