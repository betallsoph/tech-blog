import Dexie, { type Table } from 'dexie';
import type { ContextAttemptRow, CycleDayCheck, PhotoModeId, PhotoNoteRow, SrsCard } from '../types';
import { photoNoteId } from '../types';
import { bundledVocab } from '../data/bundledVocab';
import { DEFAULT_PHOTO_ID, PHOTO_GALLERY, PHOTO_MODES } from '../data/photoPrompts';
import { defaultSrsCard, isDue } from '../srs/sm2';

const PHOTO_MODE_IDS: PhotoModeId[] = PHOTO_MODES.map((m) => m.id);

export class VocabDatabase extends Dexie {
  srsCards!: Table<SrsCard, string>;
  photoNotes!: Table<PhotoNoteRow, string>;
  cycleChecks!: Table<CycleDayCheck, number>;
  contextAttempts!: Table<ContextAttemptRow, string>;
  meta!: Table<{ key: string; value: string }, string>;

  constructor() {
    super('ContextVocabDB');
    this.version(1).stores({
      srsCards: 'itemId',
      photoNotes: 'modeId',
      cycleChecks: 'day',
      meta: 'key',
    });
    this.version(2)
      .stores({
        srsCards: 'itemId',
        photoNotes: 'id, photoId, modeId',
        cycleChecks: 'day',
        meta: 'key',
      })
      .upgrade(async (tx) => {
        const legacy = await tx
          .table('photoNotes')
          .toArray() as Array<{
          modeId?: PhotoModeId;
          photoId?: string;
          notes?: string;
          updatedAt?: string;
          id?: string;
        }>;
        await tx.table('photoNotes').clear();
        const now = new Date().toISOString();
        for (const row of legacy) {
          if (row.photoId && row.id) continue;
          const modeId = row.modeId;
          if (!modeId) continue;
          await tx.table('photoNotes').put({
            id: photoNoteId(DEFAULT_PHOTO_ID, modeId),
            photoId: DEFAULT_PHOTO_ID,
            modeId,
            notes: row.notes ?? '',
            updatedAt: row.updatedAt ?? now,
          });
        }
      });
    this.version(3).stores({
      srsCards: 'itemId',
      photoNotes: 'id, photoId, modeId',
      cycleChecks: 'day',
      contextAttempts: 'scenarioId',
      meta: 'key',
    });
  }
}

export const db = new VocabDatabase();

async function seedEmptyPhotoNotes(): Promise<void> {
  const now = new Date().toISOString();
  for (const photo of PHOTO_GALLERY) {
    for (const modeId of PHOTO_MODE_IDS) {
      const id = photoNoteId(photo.id, modeId);
      const existing = await db.photoNotes.get(id);
      if (!existing) {
        await db.photoNotes.put({
          id,
          photoId: photo.id,
          modeId,
          notes: '',
          updatedAt: now,
        });
      }
    }
  }
}

export async function ensureSeeded(): Promise<void> {
  const flag = await db.meta.get('seeded');
  if (flag?.value === '1') {
    await seedEmptyPhotoNotes();
    return;
  }

  const cards = bundledVocab.map((item) => defaultSrsCard(item.id));
  await db.srsCards.bulkPut(cards);

  await seedEmptyPhotoNotes();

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
  const photoNotes: Record<string, Partial<Record<PhotoModeId, string>>> = {};
  for (const r of photoRows) {
    if (!photoNotes[r.photoId]) photoNotes[r.photoId] = {};
    photoNotes[r.photoId]![r.modeId] = r.notes;
  }

  return {
    version: 2 as const,
    exportedAt: new Date().toISOString(),
    srsCards,
    photoNotes,
    cycleChecks,
  };
}

export async function importAppData(data: {
  version: number;
  srsCards?: SrsCard[];
  photoNotes?: Record<string, string> | Record<string, Partial<Record<PhotoModeId, string>>>;
  cycleChecks?: CycleDayCheck[];
}): Promise<void> {
  if (data.version !== 1 && data.version !== 2) {
    throw new Error('Unsupported export version');
  }
  if (data.srsCards) await db.srsCards.bulkPut(data.srsCards);
  if (data.photoNotes) {
    const now = new Date().toISOString();
    if (data.version === 1) {
      const legacy = data.photoNotes as Record<PhotoModeId, string>;
      for (const [modeId, notes] of Object.entries(legacy)) {
        await db.photoNotes.put({
          id: photoNoteId(DEFAULT_PHOTO_ID, modeId as PhotoModeId),
          photoId: DEFAULT_PHOTO_ID,
          modeId: modeId as PhotoModeId,
          notes,
          updatedAt: now,
        });
      }
    } else {
      const nested = data.photoNotes as Record<string, Partial<Record<PhotoModeId, string>>>;
      for (const [photoId, byMode] of Object.entries(nested)) {
        for (const [modeId, notes] of Object.entries(byMode ?? {})) {
          if (notes === undefined) continue;
          await db.photoNotes.put({
            id: photoNoteId(photoId, modeId as PhotoModeId),
            photoId,
            modeId: modeId as PhotoModeId,
            notes,
            updatedAt: now,
          });
        }
      }
    }
  }
  if (data.cycleChecks) await db.cycleChecks.bulkPut(data.cycleChecks);
}