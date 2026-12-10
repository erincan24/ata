export type EventCategory =
  | 'Bilim ve Teknoloji'
  | 'Sanat ve Tasarım'
  | 'Kültür ve Edebiyat'
  | 'Spor ve Başarı'
  | 'Sosyal Sorumluluk'
  | 'Doğa ve Çevre';

export type PriorityTier = 1 | 2 | 3;

export type SvgMotif =
  | 'robotics'
  | 'copper'
  | 'science'
  | 'music'
  | 'literature'
  | 'sports'
  | 'botanical'
  | 'astronomy'
  | 'architecture'
  | 'textile'
  | 'geometry'
  | 'theater';

export interface AgentAuditRecord {
  agentAApproved: boolean;
  agentANote: string;
  agentBApproved: boolean;
  agentBNote: string;
  ceoDecision: string;
}

export interface MagazineArticle {
  id: string;
  pageNumber: number;
  title: string;
  subtitle: string;
  category: EventCategory;
  priorityTier: PriorityTier;
  schoolName: string;
  district: string;
  eventDate: string;
  sourceUrl: string;
  imageUrl?: string;
  svgMotif: SvgMotif;
  figureCaption: string;
  pullQuote: string;
  bodyParagraphs: string[];
  highlights: string[];
  agentAudit: AgentAuditRecord;
}

export interface DirectorForeword {
  directorName: string;
  directorTitle: string;
  heading: string;
  paragraphs: string[];
  quote: string;
}

export interface MagazineIssue {
  issueNumber: string;
  periodLabel: string;
  quarterName: string;
  title: string;
  subtitle: string;
  coverImageUrl: string;
  foreword: DirectorForeword;
  articles: MagazineArticle[];
  backCoverNote: string;
}

export type ConsensusStatus = 'approved' | 'split' | 'rejected';

export interface AgentVerdict {
  approved: boolean;
  score: number;
  category: EventCategory | 'Kurumsal Ziyaret / Kapsam Dışı';
  reason: string;
  isInstitutionalNoise: boolean;
}

export interface WorkflowCandidate {
  id: string;
  title: string;
  schoolName: string;
  district: string;
  sourceUrl: string;
  publishedDate: string;
  rawSummary: string;
  imageUrls: string[];
  agentA?: AgentVerdict;
  agentB?: AgentVerdict;
  consensus?: ConsensusStatus;
  priorityRank?: number;
}

export interface QuarterlyScheduleItem {
  issue: string;
  period: string;
  months: string;
  status: 'Yayında' | 'Planlandı';
  targetPages: number;
  focus: string;
}

export interface MebSourcePortal {
  id: string;
  name: string;
  district: string;
  url: string;
  type: 'İl Müdürlüğü' | 'İlçe Müdürlüğü' | 'Okul Portalı';
}
