import { motion } from 'framer-motion';
import { Award, ChevronRight, Linkedin, Lock, Sparkles } from 'lucide-react';
import { L } from '../../i18n';
import {
  getCertificateRecipientName,
  getCurriculumProgress,
  getLinkedInAddToProfileUrl,
  isCurriculumCompleted,
} from '../../lib/certificate';
import { usePlayer } from '../../state/PlayerContext';

interface CertificateCardProps {
  onOpenModal: () => void;
}

export default function CertificateCard({ onOpenModal }: CertificateCardProps) {
  const { profile } = usePlayer();
  const completed = isCurriculumCompleted(profile);
  const progress = getCurriculumProgress(profile);
  const recipientName = getCertificateRecipientName(profile);
  const linkedInAddUrl = getLinkedInAddToProfileUrl(profile);

  if (completed) {
    return (
      <div className="relative overflow-hidden rounded-3xl border-2 border-gold/60 bg-gradient-to-br from-amber-500/20 via-slate-900 to-slate-950 p-4 sm:p-5 shadow-lg">
        <div className="pointer-events-none absolute -right-6 -bottom-6 opacity-10">
          <Award size={140} className="text-gold" />
        </div>

        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gold text-slate-950 shadow-md">
              <Award size={22} />
            </div>
            <div>
              <div className="inline-flex items-center gap-1.5 rounded-full bg-gold/20 px-2 py-0.5 text-[10px] font-black uppercase tracking-wider text-gold">
                <Sparkles size={11} /> {L('Certificat Officiel Prêt', 'Official Certificate Ready')}
              </div>
              <h3 className="mt-1 text-base font-extrabold text-white">
                {L('Gestion Commerciale & Trésorerie', 'Retail & Cash Flow Management')}
              </h3>
              <p className="text-xs text-slate-300">
                {L('Délivré à :', 'Awarded to:')} <strong className="text-white">{recipientName}</strong>
              </p>
            </div>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-2">
          {/* Bouton LinkedIn direct */}
          <a
            href={linkedInAddUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#0A66C2] px-3.5 py-2 text-xs font-bold text-white shadow hover:bg-[#084e96] transition"
          >
            <Linkedin size={14} className="fill-white" />
            <span>{L('Ajouter à mon profil LinkedIn', 'Add to LinkedIn profile')}</span>
          </a>

          {/* Bouton voir/imprimer */}
          <button
            onClick={onOpenModal}
            className="inline-flex items-center gap-1.5 rounded-xl border border-gold/40 bg-slate-900/90 px-3.5 py-2 text-xs font-bold text-gold hover:bg-slate-800 transition"
          >
            <span>{L('Voir & Télécharger', 'View & Download')}</span>
            <ChevronRight size={14} />
          </button>
        </div>
      </div>
    );
  }

  // État non complété (verrouillé)
  return (
    <div
      onClick={onOpenModal}
      className="cursor-pointer group relative overflow-hidden rounded-3xl border border-slate-800 bg-surface-2/60 hover:border-gold/40 p-4 sm:p-5 transition shadow-sm"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-surface-2 text-slate-400 group-hover:text-gold transition">
            <Award size={22} />
          </div>
          <div>
            <div className="inline-flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
              <Lock size={10} />
              <span>{L('Certificat Officiel LinkedIn', 'Official LinkedIn Certificate')}</span>
            </div>
            <h3 className="text-sm font-extrabold text-ink group-hover:text-gold transition">
              {L('Certificat en Gestion de Boutique', 'Shop Management Certificate')}
            </h3>
            <p className="text-xs text-muted">
              {progress.completed}/{progress.total} {L('leçons validées', 'lessons passed')} ({progress.percent}%)
            </p>
          </div>
        </div>

        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-surface-2 text-muted group-hover:bg-gold/20 group-hover:text-gold transition">
          <ChevronRight size={14} />
        </span>
      </div>

      {/* Barre de progression fine */}
      <div className="mt-3.5 h-2 w-full overflow-hidden rounded-full bg-surface-2">
        <motion.div
          className="h-full rounded-full bg-gold"
          initial={{ width: 0 }}
          animate={{ width: `${progress.percent}%` }}
        />
      </div>

      <p className="mt-2 text-[11px] text-muted">
        {progress.total - progress.completed > 0
          ? L(
              `Plus que ${progress.total - progress.completed} leçon(s) pour décrocher ton certificat et l'afficher sur LinkedIn !`,
              `Just ${progress.total - progress.completed} more lesson(s) to unlock your verified LinkedIn certificate!`,
            )
          : L('Prêt pour la certification !', 'Ready for certification!')}
      </p>
    </div>
  );
}
