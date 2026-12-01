import { motion } from 'framer-motion';
import {
  ArrowRight,
  BookOpen,
  Calculator,
  Gamepad2,
  Gift,
  Play,
  ShieldCheck,
  Sparkles,
  Users,
  WifiOff,
} from 'lucide-react';
import { L } from '../../i18n';
import { SIGNUP_BONUS } from '../../config/shop';

interface WelcomeHeroProps {
  onSignup: () => void;
  onLogin: () => void;
  onStartDemo: () => void;
}

export default function WelcomeHero({ onSignup, onLogin, onStartDemo }: WelcomeHeroProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className="flex flex-col gap-5 pb-6"
    >
      {/* ─── Hero Card Principal ─── */}
      <section className="card overflow-hidden border-gold/30 bg-gradient-to-b from-surface via-surface to-surface-2/40 shadow-xl">
        <div className="relative p-6 pt-7 text-center">
          {/* Badge haut de page */}
          <div className="inline-flex items-center gap-1.5 rounded-full border border-gold/40 bg-gold/10 px-3 py-1 text-xs font-bold text-gold">
            <Sparkles size={13} className="fill-gold" />
            <span>
              {L(
                "L'application n°1 de gestion commerciale en Afrique",
                '#1 business management app in Africa',
                'Programu namba 1 ya biashara Afrika',
                'Appli ya liboso ya mombongo na Afrika',
              )}
            </span>
          </div>

          {/* Titre percutant */}
          <h1 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">
            {L('Deviens le patron', 'Become the', 'Kuwa bosi wa', 'Kóma mokonzi ya')}{' '}
            <span className="text-gold">{L('rentable', 'profitable', 'faida', 'matabisi')}</span>{' '}
            {L('de ton commerce', 'boss of your business', 'biashara yako', 'mombongo na yo')}
          </h1>

          {/* Sous-titre rassurant */}
          <p className="mt-3 text-sm leading-relaxed text-ink/80 sm:text-[15px]">
            {L(
              'Apprends à gérer ta caisse, fixer tes prix et multiplier tes bénéfices avec un jeu de simulation réaliste et des outils de terrain. Gratuit et sans risquer ton vrai argent.',
              'Learn to manage your cash, set proper prices, and grow your profits with a realistic simulation game and real field tools. Free and without risking your own money.',
              'Jifunze kusimamia pesa, kupanga bei nzuri na kuzidisha faida kupitia mchezo halisi na vifaa vya kazi. Bure kabisa bila kupoteza pesa yako.',
              'Yekola kobomba mbongo ya kiti, kotia ntalo ya malamu mpe kobakisa matabisi na lisano ya solo mpe bisaleli ya mosala. Ya ofele kozanga kobimisa mbongo na yo.',
            )}
          </p>

          {/* ─── Bloc d'Actions Ultra-Convertissant (Dual CTA) ─── */}
          <div className="mt-6 flex flex-col gap-2.5">
            <button
              onClick={onSignup}
              className="btn-primary w-full py-4 text-base font-extrabold shadow-lg shadow-gold/20 flex items-center justify-center gap-2 transition hover:brightness-105 active:scale-[0.98]"
            >
              <span>{L('Créer mon compte gratuit', 'Create free account', 'Fungua akaunti ya bure', 'Fongola kónti ya ofele')}</span>
              <span className="flex items-center gap-1 rounded-full bg-slate-900/20 px-2 py-0.5 text-xs font-extrabold text-slate-900">
                +{SIGNUP_BONUS} <Gift size={13} />
              </span>
            </button>

            <button
              onClick={onStartDemo}
              className="btn-ghost w-full py-3.5 text-sm font-bold flex items-center justify-center gap-2 transition hover:bg-surface-2"
            >
              <Play size={16} className="fill-gold text-gold" />
              <span>
                {L(
                  'Tester la démo sans inscription (1 clic)',
                  'Try demo without signing up (1 click)',
                  'Jaribu bila kujiandikisha (bofya 1)',
                  'Meka kozanga komikoma (kofina 1)',
                )}
              </span>
            </button>

            <p className="mt-1 text-xs text-muted">
              {L('Déjà inscrit ?', 'Already registered?', 'Tayari unayo akaunti?', 'Osilá komikoma?')}{' '}
              <button
                onClick={onLogin}
                className="font-bold text-gold underline-offset-4 hover:underline"
              >
                {L('Se connecter →', 'Log in →', 'Ingia →', 'Kokɔta →')}
              </button>
            </p>
          </div>
        </div>

        {/* ─── Barre de Réassurance / Preuve Sociale ─── */}
        <div className="grid grid-cols-3 border-t border-line/60 bg-surface-2/30 px-3 py-3 text-center">
          <div className="flex flex-col items-center">
            <ShieldCheck size={18} className="text-emerald" />
            <span className="mt-1 text-[11px] font-extrabold text-ink">
              {L('100% Gratuit', '100% Free', 'Bure 100%', 'Ofele 100%')}
            </span>
            <span className="text-[10px] text-muted">
              {L('Sans pub ni CB', 'No ads or card', 'Bila matangazo', 'Kozanga karte')}
            </span>
          </div>
          <div className="flex flex-col items-center border-x border-line/50">
            <WifiOff size={18} className="text-sky" />
            <span className="mt-1 text-[11px] font-extrabold text-ink">
              {L('Hors-ligne', 'Offline mode', 'Bila mtandao', 'Kozanga neti')}
            </span>
            <span className="text-[10px] text-muted">
              {L('Économise tes datas', 'Saves mobile data', 'Inaokoa data', 'Ebatelaka megas')}
            </span>
          </div>
          <div className="flex flex-col items-center">
            <Users size={18} className="text-gold" />
            <span className="mt-1 text-[11px] font-extrabold text-ink">+10 000</span>
            <span className="text-[10px] text-muted">
              {L('Commerçants', 'Shop owners', 'Wafanyabiashara', 'Bateki')}
            </span>
          </div>
        </div>
      </section>

      {/* ─── Les 3 Piliers Concrets ─── */}
      <section className="space-y-3">
        <h2 className="px-1 text-xs font-extrabold uppercase tracking-wider text-muted">
          {L(
            'Tout pour réussir ton business',
            'Everything to grow your business',
            'Kila kitu cha kufanikisha biashara yako',
            'Nyonso mpo mombongo etambola',
          )}
        </h2>

        {/* Pilier 1 : Simulation */}
        <div className="card flex items-start gap-3.5 p-4 transition hover:border-gold/40">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gold/15 text-gold">
            <Gamepad2 size={22} />
          </div>
          <div className="min-w-0">
            <h3 className="text-sm font-extrabold text-ink">
              {L('Simulation terrain sur 30 jours', '30-day realistic shop simulation', 'Mchezo wa biashara siku 30', 'Lisano ya mombongo mikolo 30')}
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-muted">
              {L(
                'Prends des décisions quotidiennes (stock, crédits clients, imprévus) et observe directement tes bénéfices sans risquer un seul franc.',
                'Make daily business decisions (inventory, customer credit, shocks) and see the direct impact on your cash without risking a single dollar.',
                'Fanya maamuzi ya kila siku (bidhaa, mikopo, dharura) na uone faida yako bila kupoteza hata pesa moja.',
                'Zwá mikano ya mokolo na mokolo (biloko, banyongo, mikakatano) mpe mona matabisi kozanga kobungisa mbongo.',
              )}
            </p>
          </div>
        </div>

        {/* Pilier 2 : Leçons */}
        <div className="card flex items-start gap-3.5 p-4 transition hover:border-emerald/40">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-emerald/15 text-emerald">
            <BookOpen size={22} />
          </div>
          <div className="min-w-0">
            <h3 className="text-sm font-extrabold text-ink">
              {L('12 leçons concrètes & quiz express', '12 field lessons & quick quizzes', 'Masomo 12 ya vitendo & chemsha bongo', 'Mateya 12 ya solo & mituna ya noki')}
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-muted">
              {L(
                'Sépare la poche perso de la caisse pro, calcule tes marges nettes et maîtrise le Mobile Money pour éliminer les impayés.',
                'Separate personal and business cash, compute net profit margins, and master Mobile Money to avoid unpaid debts.',
                'Tofautisha pesa ya mfuko na ya biashara, piga hesabu ya faida halisi na tumia Mobile Money kuzuia madeni.',
                'Kabola mbongo ya posho na mbongo ya mombongo, meka matabisi ya solo mpe salela Mobile Money mpo na koboya nyongo.',
              )}
            </p>
          </div>
        </div>

        {/* Pilier 3 : Outils */}
        <div className="card flex items-start gap-3.5 p-4 transition hover:border-sky/40">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-sky/15 text-sky">
            <Calculator size={22} />
          </div>
          <div className="min-w-0">
            <h3 className="text-sm font-extrabold text-ink">
              {L('Outils de gestion pro pour ta vraie boutique', 'Real tools for your everyday business', 'Vifaa vya kusimamia duka lako', 'Bisaleli ya kobongisa magazi na yo')}
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-muted">
              {L(
                'Calculateur de prix de vente & marge, simulateur de change (CDF, CFA, GNF) et cahier de caisse exportable.',
                'Selling price & margin calculator, currency exchange simulator (CDF, CFA, GNF), and exportable daily cash ledger.',
                'Kikokotoo cha bei na faida, ubadilishaji wa sarafu (CDF, CFA, GNF) na daftari la mapato na matumizi.',
                'Esaleli ya kotia ntalo na matabisi, kosangisa mbongo ya bapaya (CDF, CFA, GNF) mpe kaye ya kiti ya mombongo.',
              )}
            </p>
          </div>
        </div>
      </section>

      {/* ─── Témoignage Commerçant / Preuve Sociale ─── */}
      <section className="card relative overflow-hidden border-emerald/30 bg-gradient-to-br from-emerald/10 via-surface to-surface p-4">
        <div className="flex items-center gap-1 text-gold">
          {'★'.repeat(5)}
        </div>
        <p className="mt-2 text-xs italic leading-relaxed text-ink/90">
          {L(
            '« Avant KaziBoss, je donnais trop de marchandises à crédit et ma caisse était toujours vide à la fin du mois. En 10 jours de simulation, j\'ai enfin compris comment fixer mes prix et protéger mon bénéfice. »',
            '“Before KaziBoss, I gave too much merchandise on credit and my cash drawer was empty by month-end. In 10 days of simulation, I finally understood how to price my goods and protect my profit.”',
            '“Kabla ya KaziBoss, nilikuwa nikitoa bidhaa nyingi kwa mkopo na kasha yangu ilikuwa tupu mwisho wa mwezi. Katika siku 10 za kucheza, hatimaye nilielewa jinsi ya kupanga bei na kulinda faida yangu.”',
            '« Liboso ya KaziBoss, nazalaki kopesa biloko mingi na nyongo mpe kiti na ngai ezalaki pamba na suka ya sanza. Na mikolo 10 ya lisano, nasosolaki ndenge ya kotia ntalo mpe kobatela matabisi na ngai. »',
          )}
        </p>
        <div className="mt-3 flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald/20 text-xs font-extrabold text-emerald">
            SM
          </div>
          <div>
            <p className="text-xs font-extrabold text-ink leading-tight">Sarah M.</p>
            <p className="text-[11px] text-muted">
              {L(
                'Commerçante prêt-à-porter · Kinshasa',
                'Retail shop owner · Kinshasa',
                'Muuza nguo za kisasa · Kinshasa',
                'Moteki bilamba · Kinshasa',
              )}
            </p>
          </div>
        </div>
      </section>

      {/* ─── Appel Final à l'Action ─── */}
      <section className="card p-5 text-center">
        <h3 className="text-base font-extrabold">
          {L(
            'Prêt à faire décoller ta boutique ?',
            'Ready to scale your business?',
            'Uko tayari kukuza biashara yako?',
            'Olingi mombongo na yo etambola malamu?',
          )}
        </h3>
        <p className="mt-1 text-xs text-muted">
          {L(
            'Rejoins des milliers d’entrepreneurs et commence ton apprentissage en 30 secondes.',
            'Join thousands of entrepreneurs and start learning in 30 seconds.',
            'Jiunge na maelfu ya wafanyabiashara na anza kujifunza ndani ya sekunde 30.',
            'Sangisa na bankoto ya bateki mpe banda koyekola na segonde 30.',
          )}
        </p>
        <button
          onClick={onSignup}
          className="btn-primary mt-3 w-full py-3.5 text-sm font-extrabold flex items-center justify-center gap-2 shadow-md"
        >
          <span>{L('Créer mon compte gratuit', 'Create my free account', 'Fungua akaunti ya bure', 'Fongola kónti ya ofele')}</span>
          <ArrowRight size={16} />
        </button>
      </section>
    </motion.div>
  );
}
