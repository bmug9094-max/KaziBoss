import { ALL_LESSONS } from '../data/content';
import { isEN, L } from '../i18n';
import type { PlayerProfile } from '../types';
import { todayISO } from './storage';

export const CERTIFICATE_TITLE_FR = 'Certificat KaziBoss en Gestion Commerciale & Trésorerie';
export const CERTIFICATE_TITLE_EN = 'KaziBoss Certificate in Retail & Cash Flow Management';
export const CERTIFICATE_ORGANIZATION = 'KaziBoss';

export interface Competency {
  id: string;
  emoji: string;
  title: string;
  description: string;
}

export const CERTIFICATE_COMPETENCIES: Competency[] = [
  {
    id: 'cash-separation',
    emoji: '👛',
    title: L('Séparation Caisse Pro / Perso', 'Business vs Personal Cash Separation'),
    description: L(
      'Discipline financière, versement d’un salaire fixe et interdiction des prélèvements non tracés.',
      'Financial discipline, fixed salary allocation, and strict tracking of withdrawals.',
    ),
  },
  {
    id: 'cash-journal',
    emoji: '📝',
    title: L('Tenue du Cahier de Caisse', 'Daily Cash Journal Management'),
    description: L(
      'Enregistrement quotidien systématique des entrées/sorties et réconciliation de trésorerie.',
      'Systematic daily record of cash inflows/outflows and cash reconciliation.',
    ),
  },
  {
    id: 'safety-cushion',
    emoji: '🛡️',
    title: L('Coussin de Sécurité Financier', 'Financial Safety Cushion'),
    description: L(
      'Constitution d’une réserve de trésorerie dédiée aux imprévus et aux charges fixes.',
      'Building a cash buffer dedicated to unexpected shocks and fixed expenses.',
    ),
  },
  {
    id: 'cost-pricing',
    emoji: '🏷️',
    title: L('Calcul du Coût de Revient Réel', 'Real Cost & Margin Calculation'),
    description: L(
      'Intégration du transport, des pertes et des charges cachées dans la fixation du prix de vente.',
      'Factoring in transport, spoilage, and hidden costs to set sustainable selling prices.',
    ),
  },
  {
    id: 'currency-risk',
    emoji: '💱',
    title: L('Maîtrise du Risque de Change', 'Currency & Exchange Risk Mastery'),
    description: L(
      'Gestion saine de la double monnaie (USD / devises locales), réajustement des prix face à l’inflation.',
      'Sound multi-currency management (USD / local currency), price adjustments against inflation.',
    ),
  },
  {
    id: 'credit-management',
    emoji: '🤝',
    title: L('Gestion Sécurisée du Crédit Client', 'Safe Customer Credit Policy'),
    description: L(
      'Fixation de plafonds stricts, sélection des clients solvables et techniques de recouvrement.',
      'Setting hard credit caps, assessing creditworthiness, and recovery best practices.',
    ),
  },
  {
    id: 'mobile-money',
    emoji: '📱',
    title: L('Mobile Money & Paiements Dématérialisés', 'Mobile Money & Digital Payments'),
    description: L(
      'Gestion des frais de retrait, sécurisation des codes marchands et traçabilité des transferts.',
      'Managing cash-out fees, securing merchant accounts, and verifying transactions.',
    ),
  },
  {
    id: 'growth-expansion',
    emoji: '🚀',
    title: L('Croissance & Recrutement Responsable', 'Sustainable Growth & Team Expansion'),
    description: L(
      'Calcul du seuil de rentabilité avant investissement, recrutement et ouverture d’un second point de vente.',
      'Break-even analysis before capital expenditure, hiring staff, and multi-shop scaling.',
    ),
  },
];

/** Vérifie si l’utilisateur a complété l'ensemble du cursus d’apprentissage (12 leçons). */
export function isCurriculumCompleted(profile: PlayerProfile | null | undefined): boolean {
  if (!profile || !Array.isArray(profile.completedLessons)) return false;
  return ALL_LESSONS.every((lesson) => profile.completedLessons.includes(lesson.id));
}

/** Calcule la progression dans le cursus d'apprentissage. */
export function getCurriculumProgress(profile: PlayerProfile | null | undefined) {
  const completedIds = new Set(profile?.completedLessons ?? []);
  const total = ALL_LESSONS.length;
  const completed = ALL_LESSONS.filter((l) => completedIds.has(l.id)).length;
  const remaining = ALL_LESSONS.filter((l) => !completedIds.has(l.id));
  const percent = total > 0 ? Math.round((completed / total) * 100) : 0;
  return {
    total,
    completed,
    remaining,
    percent,
    isCompleted: completed >= total,
  };
}

/** Génère un identifiant unique et authentique de certificat. */
export function generateCertificateId(profile: PlayerProfile): string {
  const year = new Date().getFullYear();
  const seed = `${profile.username || 'user'}-${profile.city || 'kin'}-${profile.xp || 100}-${profile.lastActiveDate || todayISO()}`;
  let hash = 0;
  for (let i = 0; i < seed.length; i++) {
    hash = (hash << 5) - hash + seed.charCodeAt(i);
    hash |= 0;
  }
  const code = Math.abs(hash).toString(36).toUpperCase().padStart(4, '0').slice(0, 4);
  const randomSuffix = Math.floor(1000 + Math.random() * 9000);
  return `KB-${year}-${code}${randomSuffix}`;
}

export function getOrCreateCertificateId(profile: PlayerProfile): string {
  if (profile.certificateId && profile.certificateId.startsWith('KB-')) {
    return profile.certificateId;
  }
  return generateCertificateId(profile);
}

export function getCertificateRecipientName(profile: PlayerProfile): string {
  if (profile.certificateFullName && profile.certificateFullName.trim().length > 0) {
    return profile.certificateFullName.trim();
  }
  if (profile.username && profile.username !== 'Invité' && profile.username !== 'Guest') {
    return profile.username.trim();
  }
  return L('Apprenant KaziBoss', 'KaziBoss Learner');
}

export function formatCertificateDate(dateIso?: string | null): string {
  const iso = dateIso || todayISO();
  try {
    const [year, month, day] = iso.split('-').map(Number);
    const d = new Date(year, (month || 1) - 1, day || 1);
    return new Intl.DateTimeFormat(isEN ? 'en-US' : 'fr-FR', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    }).format(d);
  } catch {
    return iso;
  }
}

/** URL publique de vérification du certificat */
export function getCertificateVerificationUrl(certId: string, recipientName: string, issuedAt?: string | null): string {
  const base = 'https://www.kaziboss.com/certificat.html';
  const params = new URLSearchParams({
    id: certId,
    name: recipientName,
    date: issuedAt || todayISO(),
  });
  return `${base}?${params.toString()}`;
}

/**
 * URL officielle LinkedIn pour ajouter la certification en 1 clic
 * Formulaire prérempli sur https://www.linkedin.com/profile/add
 */
export function getLinkedInAddToProfileUrl(profile: PlayerProfile): string {
  const certId = getOrCreateCertificateId(profile);
  const name = getCertificateRecipientName(profile);
  const issuedIso = profile.certificateIssuedAt || todayISO();
  const [yearStr, monthStr] = issuedIso.split('-');
  const issueYear = Number(yearStr) || new Date().getFullYear();
  const issueMonth = Number(monthStr) || new Date().getMonth() + 1;
  const certUrl = getCertificateVerificationUrl(certId, name, issuedIso);
  const certTitle = isEN ? CERTIFICATE_TITLE_EN : CERTIFICATE_TITLE_FR;

  const base = 'https://www.linkedin.com/profile/add';
  const query = new URLSearchParams({
    startTask: 'CERTIFICATION_NAME',
    name: certTitle,
    organizationName: CERTIFICATE_ORGANIZATION,
    issueYear: String(issueYear),
    issueMonth: String(issueMonth),
    certUrl,
    certId,
  });

  return `${base}?${query.toString()}`;
}

/** Lien pour partager une publication de félicitations sur son fil LinkedIn */
export function getLinkedInSharePostUrl(profile: PlayerProfile): string {
  const certId = getOrCreateCertificateId(profile);
  const name = getCertificateRecipientName(profile);
  const certUrl = getCertificateVerificationUrl(certId, name, profile.certificateIssuedAt);
  return `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(certUrl)}`;
}

/** Message pré-formaté pour WhatsApp ou réseaux sociaux */
export function getCertificateShareMessage(profile: PlayerProfile): string {
  const certId = getOrCreateCertificateId(profile);
  const name = getCertificateRecipientName(profile);
  const url = getCertificateVerificationUrl(certId, name, profile.certificateIssuedAt);
  return L(
    `🎓 J'ai obtenu mon Certificat KaziBoss en Gestion Commerciale & Trésorerie ! Vérifier mon certificat officiel : ${url}`,
    `🎓 I earned my KaziBoss Certificate in Retail & Cash Flow Management! Verify my official credential: ${url}`,
  );
}
