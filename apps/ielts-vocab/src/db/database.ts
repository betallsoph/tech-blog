import Dexie, { type Table } from 'dexie';
import type { CycleDayCheck, PhotoModeId, SrsCard } from '../types';
import { bundledVocab } from '../data/bundledVocab';
import { defaultSrsCard, isDue } from '../srs/sm2';

export class VocabDatabase extends Dexie {
  srsCards!: Table<SrsCard, string>;
  photoNotes!: Table<{ modeId: PhotoModeId; notes: string; updatedAt: string }, PhotoModeId>;
  cycleChecks!: Table<CycleDayCheck, number>;
  meta!: Table<{ key: string; value: string }, string>;

  constructor() {
    super('ContextVocabDB');
    this.version(1).stores({
      srsCards: 'itemId',
      photoNotes: 'modeId',
      cycleChecks: 'day',
      meta: 'key',
    });
  }
}

export const db = new VocabDatabase();

export async function ensureSeeded(): Promise<void> {
  const flag = await db.meta.get('seeded');
  if (flag?.value === '1') return;

  const cards = bundledVocab.map((item) => defaultSrsCard(item.id));
  await db.srsCards.bulkPut(cards);

  const modes: PhotoModeId[] = [
    'observational_layers',
    'prompt_cards',
    'overview_detail',
    'word_upgrade',
    'cause_effect',
  ];
  const now = new Date().toISOString();
  for (const modeId of modes) {
    await db.photoNotes.put({ modeId, notes: '', updatedAt: now });
  }

  for (let day = 1; day <= 7; day++) {
    await db.cycleChecks.put({ day, completed: false, note: '' });
  }

  await db.meta.put({ key: 'seeded', value: '1' });
}

export async function getDueQueue(limit = 30): Promise<SrsCard[]> {
  const all = await db.srsCards.toArray();
  return all.filter((c) => isDue(c)).slice(0, limit);
}

export async function exportAppData() {
  const srsCards = await db.srsCards.toArray();
  const photoRows = await db.photoNotes.toArray();
  const cycleChecks = await db.cycleChecks.orderBy('day').toArray();
  const photoNotes = Object.fromEntries(
    photoRows.map((r) => [r.modeId, r.notes]),
  ) as Record<PhotoModeId, string>;

  return {
    version: 1 as const,
    exportedAt: new Date().toISOString(),
    srsCards,
    photoNotes,
    cycleChecks,
  };
}

export async function importAppData(data: {
  version: number;
  srsCards?: SrsCard[];
  photoNotes?: Record<string, string>;
  cycleChecks?: CycleDayCheck[];
}): Promise<void> {
  if (data.version !== 1) throw new Error('Unsupported export version');
  if (data.srsCards) await db.srsCards.bulkPut(data.srsCards);
  if (data.photoNotes) {
    const now = new Date().toISOString();
    for (const [modeId, notes] of Object.entries(data.photoNotes)) {
      await db.photoNotes.put({
        modeId: modeId as PhotoModeId,
        notes,
        updatedAt: now,
      });
    }
  }
  if (data.cycleChecks) await db.cycleChecks.bulkPut(data.cycleChecks);
}