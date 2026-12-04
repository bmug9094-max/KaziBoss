import { motion } from 'framer-motion';
import {
  Award,
  Check,
  CheckCircle2,
  Copy,
  Edit3,
  Linkedin,
  Lock,
  Printer,
  Share2,
  ShieldCheck,
  Sparkles,
  X,
} from 'lucide-react';
import { useState } from 'react';
import { ALL_LESSONS } from '../../data/content';
import { L } from '../../i18n';
import {
  CERTIFICATE_COMPETENCIES,
  CERTIFICATE_ORGANIZATION,
  formatCertificateDate,
  getCertificateRecipientName,
  getCertificateVerificationUrl,
  getCurriculumProgress,
  getLinkedInAddToProfileUrl,
  getLinkedInSharePostUrl,
  getOrCreateCertificateId,
  isCurriculumCompleted,
} from '../../lib/certificate';
import { goTo } from '../../lib/ui';
import { usePlayer } from '../../state/PlayerContext';

interface CertificateModalProps {
  open: boolean;
  onClose: () => void;
}

export default function CertificateModal({ open, onClose }: CertificateModalProps) {
  const { profile, update, notify } = usePlayer();
  const completed = isCurriculumCompleted(profile);
  const progress = getCurriculumProgress(profile);

  const [editingName, setEditingName] = useState(false);
  const [nameInput, setNameInput] = useState(profile.certificateFullName || profile.username || '');
  const [copied, setCopied] = useState(false);

  if (!open) return null;

  const certId = getOrCreateCertificateId(profile);
  const recipientName = getCertificateRecipientName(profile);
  const issuedDate = formatCertificateDate(profile.certificateIssuedAt);
  const verifyUrl = getCertificateVerificationUrl(certId, recipientName, profile.certificateIssuedAt);
  const linkedInAddUrl = getLinkedInAddToProfileUrl(profile);
  const linkedInShareUrl = getLinkedInSharePostUrl(profile);

  const handleSaveName = () => {
    const trimmed = nameInput.trim();
    if (!trimmed) return;
    update((p) => ({ ...p, certificateFullName: trimmed }));
    setEditingName(false);
    notify(L('Nom mis à jour sur le certificat', 'Name updated on certificate'), 'success');
  };

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(verifyUrl);
      setCopied(true);
      notify(L('Lien de vérification copié !', 'Verification link copied!'), 'gold');
      setTimeout(() => setCopied(false), 2500);
    } catch {
      notify(verifyUrl, 'info');
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-3 sm:p-5 backdrop-blur-sm overflow-y-auto">
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="relative my-auto flex w-full max-w-2xl flex-col rounded-3xl border border-gold/40 bg-slate-950 p-5 sm:p-7 shadow-2xl text-slate-100 max-h-[92vh] overflow-y-auto"
      >
        {/* Fermer */}
        <button
          onClick={onClose}
          className="no-print absolute top-4 right-4 rounded-full p-2 text-slate-400 hover:bg-slate-800 hover:text-white transition"
          aria-label={L('Fermer', 'Close')}
        >
          <X size={20} />
        </button>

        {completed ? (
          /* ================= ÉTAT DÉBLOQUÉ ================= */
          <div className="flex flex-col gap-5">
            {/* Barre d'actions supérieure */}
            <div className="no-print flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-4 pr-8">
              <div className="flex items-center gap-2">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gold/20 text-gold">
                  <Award size={20} />
                </span>
                <div>
                  <h3 className="text-sm font-extrabold text-gold">{L('Certificat Officiel Vérifié', 'Official Verified Certificate')}</h3>
                  <p className="text-[11px] text-slate-400">ID : {certId}</p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {/* Bouton LinkedIn officiel */}
                <a
                  href={linkedInAddUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#0A66C2] px-3.5 py-2 text-xs font-bold text-white shadow-md hover:bg-[#084e96] transition"
                  title={L('Ajouter à la section Licences et certifications de LinkedIn', 'Add to LinkedIn Licenses and Certifications')}
                >
                  <Linkedin size={15} className="fill-white" />
                  <span>{L('Ajouter à LinkedIn', 'Add to LinkedIn')}</span>
                </a>

                {/* Copier lien */}
                <button
                  onClick={handleCopyLink}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-xs font-semibold text-slate-200 hover:border-gold/50 transition"
                  title={L('Copier le lien public vérifiable', 'Copy verifiable public link')}
                >
                  {copied ? <Check size={14} className="text-emerald-400" /> : <Copy size={14} />}
                  <span>{copied ? L('Copié !', 'Copied!') : L('Copier lien', 'Copy link')}</span>
                </button>

                {/* Imprimer / PDF */}
                <button
                  onClick={handlePrint}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-xs font-semibold text-slate-200 hover:border-gold/50 transition"
                  title={L('Imprimer ou enregistrer en PDF', 'Print or save as PDF')}
                >
                  <Printer size={14} />
                  <span>{L('PDF / Imprimer', 'PDF / Print')}</span>
                </button>
              </div>
            </div>

            {/* Édition du nom officiel */}
            <div className="no-print rounded-2xl border border-slate-800 bg-slate-900/60 p-3 flex flex-wrap items-center justify-between gap-2">
              <div className="text-xs text-slate-300">
                <span className="text-slate-400">{L('Nom sur le certificat :', 'Name on certificate:')} </span>
                <strong className="text-white font-bold">{recipientName}</strong>
              </div>
              {!editingName ? (
                <button
                  onClick={() => {
                    setNameInput(recipientName);
                    setEditingName(true);
                  }}
                  className="inline-flex items-center gap-1 text-xs font-bold text-gold hover:underline"
                >
                  <Edit3 size={12} /> {L('Changer de nom', 'Edit name')}
                </button>
              ) : (
                <div className="flex w-full items-center gap-2 sm:w-auto">
                  <input
                    type="text"
                    value={nameInput}
                    onChange={(e) => setNameInput(e.target.value)}
                    placeholder={L('Prénom et Nom réels', 'First and Last name')}
                    className="flex-1 rounded-lg border border-slate-700 bg-slate-950 px-2.5 py-1 text-xs text-white focus:border-gold focus:outline-none sm:w-48"
                  />
                  <button onClick={handleSaveName} className="rounded-lg bg-gold px-2.5 py-1 text-xs font-bold text-slate-950">
                    {L('OK', 'Save')}
                  </button>
                  <button onClick={() => setEditingName(false)} className="text-xs text-slate-400 hover:text-white">
                    {L('Annuler', 'Cancel')}
                  </button>
                </div>
              )}
            </div>

            {/* LE CERTIFICAT DÉCORÉ (PRINTABLE) */}
            <div
              id="printable-certificate"
              className="relative overflow-hidden rounded-2xl border-4 border-double border-amber-500/70 bg-gradient-to-b from-[#0B132B] via-[#0D1B2A] to-[#0B132B] p-6 sm:p-8 text-center shadow-2xl"
            >
              {/* Filigrane discret */}
              <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-[0.03]">
                <Award size={360} />
              </div>

              {/* Coins décoratifs dorés */}
              <div className="pointer-events-none absolute top-2 left-2 text-gold/40 text-xs">✦</div>
              <div className="pointer-events-none absolute top-2 right-2 text-gold/40 text-xs">✦</div>
              <div className="pointer-events-none absolute bottom-2 left-2 text-gold/40 text-xs">✦</div>
              <div className="pointer-events-none absolute bottom-2 right-2 text-gold/40 text-xs">✦</div>

              {/* En-tête académique */}
              <div className="flex flex-col items-center">
                <div className="flex items-center gap-2 text-gold">
                  <Sparkles size={16} />
                  <span className="text-[11px] font-extrabold uppercase tracking-widest text-amber-400">
                    {CERTIFICATE_ORGANIZATION} · {L('ACADÉMIE DE GESTION COMMERCIALE', 'COMMERCIAL MANAGEMENT ACADEMY')}
                  </span>
                  <Sparkles size={16} />
                </div>
                <h1 className="mt-2 text-2xl sm:text-3xl font-black uppercase tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-amber-400 to-amber-100">
                  {L('CERTIFICAT DE RÉUSSITE', 'CERTIFICATE OF ACHIEVEMENT')}
                </h1>
                <p className="mt-0.5 text-xs font-semibold text-slate-300">
                  {L(
                    'Programme Certifiant en Gestion Commerciale & Trésorerie d’Entreprise',
                    'Certified Program in Retail & Corporate Cash Management',
                  )}
                </p>
                <div className="my-3 flex items-center justify-center gap-2 text-amber-500/60">
                  <span className="h-px w-12 bg-amber-500/40"></span>
                  <span className="text-xs">✦ ✦ ✦</span>
                  <span className="h-px w-12 bg-amber-500/40"></span>
                </div>
              </div>

              {/* Titulaire */}
              <div className="my-3">
                <p className="text-xs italic text-slate-400">{L('Ce titre officiel est décerné avec félicitations à :', 'This official credential is awarded with distinction to:')}</p>
                <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold tracking-tight text-white border-b-2 border-amber-500/40 inline-block px-4 pb-1">
                  {recipientName}
                </h2>
              </div>

              {/* Attestation */}
              <p className="mx-auto mt-2 max-w-lg text-xs leading-relaxed text-slate-300">
                {L(
                  'Pour avoir suivi avec succès et validé l’intégralité des 12 modules d’apprentissage pratique et 56 évaluations de simulation KaziBoss, attestant de la maîtrise opérationnelle des compétences clés suivantes :',
                  'For having successfully completed and passed all 12 practical learning modules and 56 simulation assessments on KaziBoss, demonstrating operational mastery of the following core competencies:',
                )}
              </p>

              {/* Grille des compétences validées */}
              <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-2 text-left">
                {CERTIFICATE_COMPETENCIES.map((c) => (
                  <div key={c.id} className="rounded-xl border border-amber-500/20 bg-slate-900/80 p-2.5">
                    <div className="flex items-center gap-1.5 text-gold">
                      <span className="text-sm">{c.emoji}</span>
                      <CheckCircle2 size={12} className="text-emerald-400 shrink-0" />
                    </div>
                    <p className="mt-1 text-[11px] font-bold text-slate-200 line-clamp-1">{c.title}</p>
                    <p className="text-[9px] text-slate-400 line-clamp-2 mt-0.5">{c.description}</p>
                  </div>
                ))}
              </div>

              {/* Sceau & Signatures */}
              <div className="mt-6 flex flex-wrap items-end justify-between gap-4 border-t border-amber-500/30 pt-4 text-left">
                {/* Date et ID */}
                <div className="text-xs text-slate-400 space-y-0.5">
                  <p>
                    <span className="text-slate-500">{L('Délivré le :', 'Issued on:')} </span>
                    <strong className="text-slate-200 font-semibold">{issuedDate}</strong>
                  </p>
                  <p>
                    <span className="text-slate-500">{L('Identifiant unique :', 'Credential ID:')} </span>
                    <span className="font-mono text-[11px] text-amber-300 font-semibold">{certId}</span>
                  </p>
                  <p className="inline-flex items-center gap-1 text-[10px] text-emerald-400 font-bold">
                    <ShieldCheck size={12} /> {L('Vérifié & Authentifié en ligne', 'Verified & Authenticated online')}
                  </p>
                </div>

                {/* Sceau doré visuel */}
                <div className="flex flex-col items-center">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full border-2 border-dashed border-amber-400 bg-gradient-to-br from-amber-500/20 to-amber-700/20 shadow-inner text-amber-400">
                    <Award size={28} />
                  </div>
                  <span className="mt-1 text-[8px] font-black uppercase tracking-wider text-amber-400">
                    ★ KAZIBOSS SEAL ★
                  </span>
                </div>

                {/* Signature */}
                <div className="text-right text-xs">
                  <p className="font-serif italic text-base text-amber-300 font-medium">Don-Beni M.</p>
                  <p className="text-[10px] font-bold text-slate-200">Don-Beni MUGISHO GWA MULUME</p>
                  <p className="text-[9px] text-slate-400">{L('Fondateur & Direction Pédagogique', 'Founder & Head of Curriculum')}</p>
                </div>
              </div>
            </div>

            {/* Guide d'intégration LinkedIn */}
            <div className="no-print rounded-2xl border border-slate-800 bg-slate-900/80 p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs font-bold text-slate-200">
                  <Linkedin size={16} className="text-[#0A66C2]" />
                  <span>{L('Comment l’ajouter sur ton profil LinkedIn ?', 'How to add it to your LinkedIn profile?')}</span>
                </div>
                <a
                  href={linkedInShareUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-bold text-[#0A66C2] hover:underline"
                >
                  <Share2 size={12} /> {L('Publier sur LinkedIn', 'Post on LinkedIn')}
                </a>
              </div>
              <p className="mt-2 text-xs text-slate-400 leading-relaxed">
                {L(
                  'Clique sur le bouton bleu « Ajouter à LinkedIn » ci-dessus. LinkedIn s’ouvrira avec tous les champs pré-remplis (titre, organisme KaziBoss, date et URL de vérification). Il te suffit de cliquer sur « Enregistrer » pour l’afficher fièrement sur ton profil !',
                  'Click the blue "Add to LinkedIn" button above. LinkedIn will open with all details pre-filled (title, issuing organization KaziBoss, date, and verification URL). Simply click "Save" to display it on your profile!',
                )}
              </p>
            </div>
          </div>
        ) : (
          /* ================= ÉTAT VERROUILLÉ ================= */
          <div className="flex flex-col items-center text-center py-2">
            <div className="relative mb-3">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-amber-500/30 bg-amber-500/10 text-amber-400">
                <Award size={32} />
              </div>
              <span className="absolute -bottom-1 -right-1 flex h-6 w-6 items-center justify-center rounded-full bg-slate-900 border border-slate-700 text-slate-300">
                <Lock size={12} />
              </span>
            </div>

            <h2 className="text-xl font-extrabold text-white">
              {L('Certificat Officiel KaziBoss · LinkedIn', 'Official KaziBoss LinkedIn Certificate')}
            </h2>
            <p className="mt-1 text-xs text-slate-400 max-w-md">
              {L(
                'Ce certificat certifie ta maîtrise de la gestion de boutique et de trésorerie. Il se débloque uniquement après avoir complété les 12 leçons du cursus.',
                'This certificate verifies your mastery of shop and cash flow management. It unlocks only after completing all 12 lessons of the curriculum.',
              )}
            </p>

            {/* Jauge de progression */}
            <div className="mt-5 w-full max-w-md rounded-2xl border border-slate-800 bg-slate-900/80 p-4 text-left">
              <div className="flex items-center justify-between text-xs font-bold">
                <span className="text-slate-300">{L('Progression du cursus', 'Curriculum progress')}</span>
                <span className="text-gold font-extrabold">
                  {progress.completed}/{progress.total} {L('leçons validées', 'lessons passed')} ({progress.percent}%)
                </span>
              </div>
              <div className="mt-2.5 h-3 overflow-hidden rounded-full bg-slate-800">
                <motion.div
                  className="h-full rounded-full bg-gradient-to-r from-amber-500 to-amber-300"
                  initial={{ width: 0 }}
                  animate={{ width: `${progress.percent}%` }}
                  transition={{ duration: 0.6 }}
                />
              </div>

              {/* Compétences restantes */}
              <div className="mt-4 border-t border-slate-800/80 pt-3">
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2">
                  {L('Leçons du cursus :', 'Curriculum lessons:')}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 max-h-48 overflow-y-auto pr-1">
                  {ALL_LESSONS.map((lesson) => {
                    const isDone = profile.completedLessons.includes(lesson.id);
                    return (
                      <div
                        key={lesson.id}
                        className={`flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-xs ${
                          isDone ? 'bg-emerald-950/40 text-emerald-300 border border-emerald-800/40' : 'bg-slate-950/40 text-slate-400 border border-slate-800/40'
                        }`}
                      >
                        {isDone ? (
                          <CheckCircle2 size={13} className="text-emerald-400 shrink-0" />
                        ) : (
                          <Lock size={12} className="text-slate-500 shrink-0" />
                        )}
                        <span className="truncate">{lesson.title}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Bouton d'action */}
            <div className="mt-6 flex w-full max-w-md flex-col gap-2">
              <button
                onClick={() => {
                  onClose();
                  goTo('learn');
                }}
                className="btn-primary w-full py-3.5 text-sm font-extrabold shadow-lg"
              >
                {L('Continuer l’apprentissage (cours & quiz)', 'Continue learning (lessons & quizzes)')}
              </button>
              <button onClick={onClose} className="btn-ghost py-2 text-xs text-slate-400 hover:text-white">
                {L('Fermer', 'Close')}
              </button>
            </div>
          </div>
        )}
      </motion.div>
    </div>
  );
}
