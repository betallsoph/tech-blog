import { useEffect, useState } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import { PHOTO_MODES, PRACTICE_IMAGE } from '../data/photoPrompts';
import { db } from '../db/database';
import type { PhotoModeId } from '../types';

export function PhotoPage() {
  const [modeId, setModeId] = useState<PhotoModeId>('observational_layers');
  const mode = PHOTO_MODES.find((m) => m.id === modeId)!;

  const row = useLiveQuery(() => db.photoNotes.get(modeId), [modeId]);
  const [draft, setDraft] = useState('');

  useEffect(() => {
    setDraft(row?.notes ?? '');
  }, [row?.notes, modeId]);

  async function save() {
    await db.photoNotes.put({
      modeId,
      notes: draft,
      updatedAt: new Date().toISOString(),
    });
  }

  return (
    <>
      <h1>Mô tả ảnh</h1>
      <p className="muted">
        Một ảnh cố định · Năm kiểu luyện · Gợi ý có sẵn · Chỉ ghi chú của bạn (không chấm điểm tự động).
      </p>

      <div className="photo-wrap card">
        <img src={PRACTICE_IMAGE} alt="Cảnh đô thị để luyện mô tả" width={800} height={500} />
      </div>

      <div className="tabs" role="tablist">
        {PHOTO_MODES.map((m) => (
          <button
            key={m.id}
            type="button"
            role="tab"
            aria-selected={m.id === modeId}
            className={m.id === modeId ? 'active' : undefined}
            onClick={() => setModeId(m.id)}
          >
            {m.labelVi}
          </button>
        ))}
      </div>

      <div className="card">
        <h2>{mode.labelVi}</h2>
        <ol className="prompt-list">
          {mode.prompts.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ol>
        <label htmlFor="photo-notes">Ghi chú của bạn</label>
        <textarea
          id="photo-notes"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="Viết mô tả, từ vựng, hoặc dàn ý theo các gợi ý trên..."
        />
        <p style={{ marginTop: '0.75rem' }}>
          <button type="button" className="primary" onClick={() => void save()}>
            Lưu ghi chú
          </button>
          {row?.updatedAt && (
            <span className="muted" style={{ marginLeft: '0.75rem' }}>
              Lưu lần cuối: {new Date(row.updatedAt).toLocaleString('vi-VN')}
            </span>
          )}
        </p>
      </div>
    </>
  );
}