import { useEffect, useState } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import { DEFAULT_PHOTO_ID, PHOTO_GALLERY, PHOTO_MODES } from '../data/photoPrompts';
import { db } from '../db/database';
import type { PhotoModeId } from '../types';
import { photoNoteId } from '../types';

export function PhotoPage() {
  const [photoId, setPhotoId] = useState(DEFAULT_PHOTO_ID);
  const [modeId, setModeId] = useState<PhotoModeId>('observational_layers');

  const photo = PHOTO_GALLERY.find((p) => p.id === photoId) ?? PHOTO_GALLERY[0]!;
  const mode = PHOTO_MODES.find((m) => m.id === modeId)!;
  const noteKey = photoNoteId(photo.id, modeId);

  const row = useLiveQuery(() => db.photoNotes.get(noteKey), [noteKey]);
  const [draft, setDraft] = useState('');

  useEffect(() => {
    setDraft(row?.notes ?? '');
  }, [row?.notes, noteKey]);

  async function save() {
    await db.photoNotes.put({
      id: noteKey,
      photoId: photo.id,
      modeId,
      notes: draft,
      updatedAt: new Date().toISOString(),
    });
  }

  return (
    <>
      <h1>Mô tả ảnh</h1>
      <p className="muted">
        Bộ ảnh thật (Unsplash/Pexels) · Năm kiểu luyện · Gợi ý có sẵn · Chỉ ghi chú của bạn (không chấm điểm tự động).
      </p>

      <label className="muted photo-picker-label" htmlFor="photo-select">
        Chọn ảnh
      </label>
      <div className="photo-tabs" role="tablist" aria-label="Chọn ảnh luyện tập">
        {PHOTO_GALLERY.map((p) => (
          <button
            key={p.id}
            type="button"
            role="tab"
            aria-selected={p.id === photoId}
            className={p.id === photoId ? 'active' : undefined}
            onClick={() => setPhotoId(p.id)}
          >
            {p.labelVi}
          </button>
        ))}
      </div>
      <select
        id="photo-select"
        className="photo-select"
        value={photoId}
        onChange={(e) => setPhotoId(e.target.value)}
        aria-label="Chọn ảnh (danh sách)"
      >
        {PHOTO_GALLERY.map((p) => (
          <option key={p.id} value={p.id}>
            {p.labelVi}
            {p.topicTag ? ` · ${p.topicTag}` : ''}
          </option>
        ))}
      </select>

      <div className="photo-wrap card">
        <img
          src={photo.imageUrl}
          alt={photo.labelVi}
          width={1200}
          height={750}
          loading="lazy"
        />
        <p className="photo-credit muted">
          {photo.creditText} ·{' '}
          <a href={photo.sourceLink} target="_blank" rel="noopener noreferrer">
            Nguồn &amp; giấy phép
          </a>
        </p>
      </div>

      <div className="tabs" role="tablist" aria-label="Kiểu luyện mô tả">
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
        <h2>
          {mode.labelVi}
          <span className="muted" style={{ fontWeight: 400, fontSize: '0.95rem' }}>
            {' '}
            — {photo.labelVi}
          </span>
        </h2>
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