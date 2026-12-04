import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Award, CheckCircle2, Coins, Sparkles, Trophy, X, XCircle } from 'lucide-react';
import { useState } from 'react';
import { playChime, playSuccess } from '../../lib/sound';
import { usePlayer } from '../../state/PlayerContext';
import type { Lesson, ModuleColor, QuizKind } from '../../types';
import { L } from '../../i18n';
import { ALL_LESSONS } from '../../data/content';
import { getOrCreateCertificateId } from '../../lib/certificate';
import { todayISO } from '../../lib/storage';
import QuickVote from '../feedback/QuickVote';
import CertificateModal from '../certificate/CertificateModal';

const KIND_LABEL: Record<QuizKind, string> = {
  qcm: 'Question',
  'vrai-faux': L('Vrai ou faux ?', 'True or false?'),
  calcul: L('Calcul rapide', 'Quick maths'),
  situation: L('Mise en situation', 'Real-life situation'),
};

const COINS_PER_CORRECT = 5;
const COMPLETION_BONUS = 10;

export default function LessonPlayer({ lesson, moduleColor, onClose }: { lesson: Lesson; moduleColor: ModuleColor; onClose: () => void }) {
  const { profile, reward, update, recordActivity, maybePromptSave } = usePlayer();
  const alreadyDone = profile.completedLessons.includes(lesson.id);
  const steps = lesson.theory.length + lesson.quiz.length;
  const [step, setStep] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [correct, setCorrect] = useState(0);
  const [finished, setFinished] = useState<{ xp: number; coins: number } | null>(null);
  const [curriculumDone, setCurriculumDone] = useState(false);
  const [certOpen, setCertOpen] = useState(false);

  const inTheory = step < lesson.theory.length;
  const quiz = !inTheory ? lesson.quiz[step - lesson.theory.length] : null;
  const answered = picked !== null;
  const accent = moduleColor === 'gold' ? 'bg-gold' : moduleColor === 'emerald' ? 'bg-emerald' : moduleColor === 'coral' ? 'bg-coral' : 'bg-sky';

  const pick = (i: number) => {
    if (answered || !quiz) return;
    setPicked(i);
    if (i === quiz.answer) {
      setCorrect((c) => c + 1);
      playChime();
    }
  };

  const next = () => {
    if (step + 1 < steps) {
      setStep(step + 1);
      setPicked(null);
      return;
    }
    // Fin de leçon : récompenses (réduites en révision)
    const xp = alreadyDone ? Math.round(lesson.xp / 3) : lesson.xp;
    const coins = alreadyDone ? correct : correct * COINS_PER_CORRECT + COMPLETION_BONUS;
    reward(xp, coins);
    recordActivity();

    const newCompleted = profile.completedLessons.includes(lesson.id)
      ? profile.completedLessons
      : [...profile.completedLessons, lesson.id];
    const isNowAllDone = ALL_LESSONS.every((l) => newCompleted.includes(l.id));

    update((p) => {
      const certId = isNowAllDone ? (p.certificateId || getOrCreateCertificateId(p)) : p.certificateId;
      const certDate = isNowAllDone ? (p.certificateIssuedAt || todayISO()) : p.certificateIssuedAt;
      return {
        ...p,
        completedLessons: newCompleted,
        certificateId: certId,
        certificateIssuedAt: certDate,
        stats: { ...p.stats, quizCorrect: p.stats.quizCorrect + correct, quizAnswered: p.stats.quizAnswered + lesson.quiz.length },
      };
    });

    if (isNowAllDone) {
      setCurriculumDone(true);
    }

    setFinished({ xp, coins });
    playSuccess();
    maybePromptSave();
  };

  return (
    <div className="fixed inset-0 z-40 flex justify-center bg-bg">
      <div className="pt-safe pb-safe flex w-full max-w-md flex-col px-5">
        <div className="flex items-center gap-3 py-3">
          <button onClick={onClose} className="rounded-full p-1.5 text-muted hover:bg-surface-2 hover:text-ink" aria-label={L('Quitter la leçon', 'Leave the lesson')}>
            <X size={22} />
          </button>
          <div className="h-3 flex-1 overflow-hidden rounded-full bg-surface-2">
            <motion.div className={`h-full rounded-full ${accent}`} animate={{ width: `${((finished ? steps : step) / steps) * 100}%` }} />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto py-4">
          <AnimatePresence mode="wait">
            {finished ? (
              <motion.div key="done" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="flex flex-col items-center pt-10 text-center">
                <Trophy size={72} className="fill-gold text-gold" />
                <h2 className="mt-4 text-2xl font-extrabold">{L('Leçon terminée !', 'Lesson complete!')}</h2>
                <p className="mt-1 text-muted">{lesson.title}</p>
                <p className="mt-4 text-lg font-bold">
                  {correct}/{lesson.quiz.length} {L('bonnes réponses', 'correct answers')}
                </p>
                <div className="mt-4 flex gap-3">
                  <span className="chip px-4 py-2 text-base text-gold">
                    <Sparkles size={16} /> +{finished.xp} XP
                  </span>
                  <span className="chip px-4 py-2 text-base text-gold">
                    <Coins size={16} /> +{finished.coins}
                  </span>
                </div>
                {alreadyDone && <p className="mt-3 text-xs text-muted">{L('Révision : récompenses réduites.', 'Review: reduced rewards.')}</p>}
                {curriculumDone && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="mt-5 w-full rounded-2xl border-2 border-gold/70 bg-gradient-to-br from-amber-500/20 via-slate-900 to-slate-950 p-4 text-center shadow-lg"
                  >
                    <div className="inline-flex items-center gap-1.5 rounded-full bg-gold/20 px-2.5 py-1 text-xs font-black uppercase text-gold">
                      <Sparkles size={12} /> {L('Félicitations !', 'Congratulations!')}
                    </div>
                    <h3 className="mt-2 text-base font-extrabold text-white">
                      {L('Tu as terminé tout le parcours KaziBoss !', 'You finished the full KaziBoss curriculum!')}
                    </h3>
                    <p className="mt-1 text-xs text-slate-300">
                      {L('Ton Certificat Officiel LinkedIn est débloqué et vérifié.', 'Your Official LinkedIn Certificate is unlocked and verified.')}
                    </p>
                    <button
                      onClick={() => setCertOpen(true)}
                      className="mt-3 inline-flex items-center gap-2 rounded-xl bg-gold px-4 py-2.5 text-xs font-extrabold text-slate-950 shadow-md hover:bg-gold-soft transition"
                    >
                      <Award size={16} />
                      <span>{L('🎓 Voir mon Certificat & Ajouter à LinkedIn', '🎓 View Certificate & Add to LinkedIn')}</span>
                    </button>
                  </motion.div>
                )}
                <div className="mt-6 w-full max-w-xs">
                  <QuickVote
                    id={`lesson:${lesson.id}`}
                    kind="lesson"
                    question={L('Cette leçon était claire ?', 'Was this lesson clear?')}
                    context={{ screen: 'lesson_end', lessonId: lesson.id, correct, total: lesson.quiz.length }}
                  />
                </div>
              </motion.div>
            ) : inTheory ? (
              <motion.div key={`t${step}`} initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -40 }}>
                <p className="text-xs font-extrabold uppercase tracking-widest text-muted">
                  {L('Micro-carte', 'Micro-card')} {step + 1}/{lesson.theory.length}
                </p>
                <div className="card mt-3 p-6">
                  <div className="text-6xl">{lesson.theory[step].emoji}</div>
                  <h2 className="mt-4 text-2xl font-extrabold leading-tight">{lesson.theory[step].title}</h2>
                  <p className="mt-3 text-[17px] leading-relaxed text-ink/85">{lesson.theory[step].body}</p>
                </div>
              </motion.div>
            ) : (
              quiz && (
                <motion.div key={quiz.id} initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -40 }}>
                  <p className="text-xs font-extrabold uppercase tracking-widest text-gold">{KIND_LABEL[quiz.kind]}</p>
                  <h2 className="mt-2 text-xl font-extrabold leading-snug">{quiz.question}</h2>
                  <div className="mt-5 flex flex-col gap-3">
                    {quiz.options.map((opt, i) => {
                      const isRight = i === quiz.answer;
                      const isPicked = i === picked;
                      const style = !answered
                        ? 'border-line bg-surface hover:border-muted'
                        : isRight
                          ? 'border-emerald bg-emerald/15'
                          : isPicked
                            ? 'border-coral bg-coral/15'
                            : 'border-line bg-surface opacity-60';
                      return (
                        <motion.button
                          key={i}
                          whileTap={!answered ? { scale: 0.98 } : undefined}
                          animate={answered && isPicked && !isRight ? { x: [0, -8, 8, -4, 0] } : {}}
                          onClick={() => pick(i)}
                          className={`flex items-center justify-between gap-3 rounded-2xl border-2 border-b-4 px-4 py-3.5 text-left text-[15px] font-semibold transition ${style}`}
                        >
                          {opt}
                          {answered && isRight && <CheckCircle2 size={20} className="shrink-0 text-emerald" />}
                          {answered && isPicked && !isRight && <XCircle size={20} className="shrink-0 text-coral" />}
                        </motion.button>
                      );
                    })}
                  </div>
                </motion.div>
              )
            )}
          </AnimatePresence>
        </div>

        {/* Pied : feedback + bouton */}
        <div className="pb-4">
          <AnimatePresence>
            {answered && quiz && !finished && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className={`mb-3 rounded-2xl p-4 ${picked === quiz.answer ? 'bg-emerald/15' : 'bg-coral/15'}`}
              >
                <p className={`font-extrabold ${picked === quiz.answer ? 'text-emerald' : 'text-coral'}`}>
                  {picked === quiz.answer ? `${L('Bravo !', 'Well done!')} +${alreadyDone ? 1 : COINS_PER_CORRECT} KaziCoins` : L('Pas tout à fait…', 'Not quite…')}
                </p>
                <p className="mt-1 text-sm text-ink/85">{quiz.explanation}</p>
              </motion.div>
            )}
          </AnimatePresence>
          {finished ? (
            <button onClick={onClose} className="btn-primary w-full py-4 text-base">
              {L('Continuer', 'Continue')}
            </button>
          ) : (
            <button onClick={next} disabled={!inTheory && !answered} className="btn-primary w-full py-4 text-base">
              {inTheory ? L('Compris', 'Got it') : L('Continuer', 'Continue')} <ArrowRight size={18} />
            </button>
          )}
        </div>
      </div>

      <CertificateModal open={certOpen} onClose={() => setCertOpen(false)} />
    </div>
  );
}
