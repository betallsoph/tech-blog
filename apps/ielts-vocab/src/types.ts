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

export interface PhotoNotes {
  modeId: PhotoModeId;
  notes: string;
  updatedAt: string;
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

export interface AppExport {
  version: 1;
  exportedAt: string;
  srsCards: SrsCard[];
  photoNotes: Record<PhotoModeId, string>;
  cycleChecks: CycleDayCheck[];
}