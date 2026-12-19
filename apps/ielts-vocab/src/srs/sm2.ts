import type { SrsCard } from '../types';

const MS_PER_DAY = 86_400_000;

export function defaultSrsCard(itemId: string): SrsCard {
  const today = startOfTodayIso();
  return {
    itemId,
    interval: 0,
    repetition: 0,
    easeFactor: 2.5,
    dueDate: today,
    lastReviewed: null,
  };
}

export function startOfTodayIso(): string {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  return d.toISOString();
}

export function parseDue(dueDate: string): Date {
  const d = new Date(dueDate);
  d.setHours(0, 0, 0, 0);
  return d;
}

export function isDue(card: SrsCard, today = new Date()): boolean {
  const t = new Date(today);
  t.setHours(0, 0, 0, 0);
  return parseDue(card.dueDate) <= t;
}

/** quality 0–5 (SM-2 style); productive cloze uses strict grading → map to 0–5 */
export function reviewSm2(card: SrsCard, quality: number, now = new Date()): SrsCard {
  const q = Math.max(0, Math.min(5, Math.round(quality)));
  let { repetition, easeFactor, interval } = card;

  if (q < 3) {
    repetition = 0;
    interval = 1;
  } else {
    if (repetition === 0) interval = 1;
    else if (repetition === 1) interval = 6;
    else interval = Math.round(interval * easeFactor);
    repetition += 1;
  }

  easeFactor = Math.max(
    1.3,
    easeFactor + (0.1 - (5 - q) * (0.08 + (5 - q) * 0.02)),
  );

  const due = new Date(now);
  due.setHours(0, 0, 0, 0);
  due.setTime(due.getTime() + interval * MS_PER_DAY);

  return {
    ...card,
    repetition,
    easeFactor,
    interval,
    dueDate: due.toISOString(),
    lastReviewed: now.toISOString(),
  };
}

export function qualityFromCloze(correct: boolean, partial: boolean): number {
  if (correct) return 5;
  if (partial) return 3;
  return 1;
}