import type { TopicId } from '../types';

export interface ContextModelSentence {
  id: string;
  labelVi: string;
  en: string;
  vi: string;
}

/** VI prompt → EN translation practice scenario (seed filled by data slice). */
export interface ContextScenario {
  id: string;
  titleVi: string;
  topicId?: TopicId;
  contextVi: string;
  hints: string[];
  modelSentences: ContextModelSentence[];
}

/** Populated by the context data PR; empty keeps UI buildable until merge. */
export const CONTEXT_SCENARIOS: ContextScenario[] = [];