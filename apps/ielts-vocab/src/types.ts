export const TOPIC_IDS = [
  'education',
  'environment',
  'technology',
  'health',
  'society',
  'government',
  'work_economy',
  'media',
  'cities',
  'culture',
] as const;

export type TopicId = (typeof TOPIC_IDS)[number];

export interface TopicMeta {
  id: TopicId;
  labelVi: string;
  labelEn: string;
}

export const TOPICS: TopicMeta[] = [
  { id: 'education', labelVi: 'Giáo dục', labelEn: 'Education' },
  { id: 'environment', labelVi: 'Môi trường', labelEn: 'Environment' },
  { id: 'technology', labelVi: 'Công nghệ', labelEn: 'Technology' },
  { id: 'health', labelVi: 'Sức khỏe', labelEn: 'Health' },
  { id: 'society', labelVi: 'Xã hội', labelEn: 'Society' },
  { id: 'government', labelVi: 'Chính phủ', labelEn: 'Government' },
  { id: 'work_economy', labelVi: 'Việc làm & Kinh tế', labelEn: 'Work & Economy' },
  { id: 'media', labelVi: 'Truyền thông', labelEn: 'Media' },
  { id: 'cities', labelVi: 'Đô thị', labelEn: 'Cities' },
  { id: 'culture', labelVi: 'Văn hóa', labelEn: 'Culture' },
];

export interface ContextSentence {
  en: string;
  vi: string;
}

/** One reference sentence tab for a situational context scenario */
export interface ContextModelSentence {
  en: string;
  viSmall: string;
}

/** Vietnamese situational prompt → learner produces English; hints are partial cues only */
export interface ContextScenario {
  id: string;
  labelVi: string;
  labelEn: string;
  topicTag?: TopicId;
  promptVi: string;
  hints: string[];
  modelSentences: ContextModelSentence[];
}

export interface VocabItem {
  id: string;
  topic: TopicId;
  lemma: string;
  chunk: string;
  contexts: ContextSentence[];
  clozeEn: string;
  clozeAnswer: string;
}

export interface SrsCard {
  itemId: string;
  interval: number;
  repetition: number;
  easeFactor: number;
  dueDate: string;
  lastReviewed: string | null;
}

export interface PhotoNoteRow {
  /** Composite key `{photoId}::{modeId}` */
  id: string;
  photoId: string;
  modeId: PhotoModeId;
  notes: string;
  updatedAt: string;
}

export function photoNoteId(photoId: string, modeId: PhotoModeId): string {
  return `${photoId}::${modeId}`;
}

export type PhotoModeId =
  | 'observational_layers'
  | 'prompt_cards'
  | 'overview_detail'
  | 'word_upgrade'
  | 'cause_effect';

export interface CycleDayCheck {
  day: number;
  completed: boolean;
  note: string;
}

export interface ContextDraftRow {
  scenarioId: string;
  userEn: string;
  updatedAt: string;
}

export interface AppExportV1 {
  version: 1;
  exportedAt: string;
  srsCards: SrsCard[];
  photoNotes: Record<PhotoModeId, string>;
  cycleChecks: CycleDayCheck[];
}

export interface AppExportV2 {
  version: 2;
  exportedAt: string;
  srsCards: SrsCard[];
  /** photoId → modeId → notes */
  photoNotes: Record<string, Partial<Record<PhotoModeId, string>>>;
  cycleChecks: CycleDayCheck[];
}

export type AppExport = AppExportV1 | AppExportV2;