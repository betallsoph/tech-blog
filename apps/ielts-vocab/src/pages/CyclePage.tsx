import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '../db/database';

const DAY_HINTS: Record<number, string> = {
  1: 'Ngày 1 — Duyệt 1 chủ đề mới, đọc hết ngữ cảnh (không cloze).',
  2: 'Ngày 2 — SRS cloze: 15–20 thẻ, ghi cụm sai vào sổ.',
  3: 'Ngày 3 — Mô tả ảnh: hoàn thành 2/5 chế độ (ghi chú).',
  4: 'Ngày 4 — SRS + đọc lại ngữ cảnh các mục hôm qua sai.',
  5: 'Ngày 5 — Viết 3 câu Task 2 dùng ≥2 cụm từ chủ đề tuần.',
  6: 'Ngày 6 — Mô tả ảnh: 2 chế độ còn lại + nâng cấp từ vựng.',
  7: 'Ngày 7 — Ôn SRS tất cả thẻ đến hạn + tick checklist.',
};

export function CyclePage() {
  const days = useLiveQuery(() => db.cycleChecks.orderBy('day').toArray(), []);

  async function toggle(day: number, completed: boolean) {
    const row = await db.cycleChecks.get(day);
    if (row) await db.cycleChecks.put({ ...row, completed });
  }

  async function updateNote(day: number, note: string) {
    const row = await db.cycleChecks.get(day);
    if (row) await db.cycleChecks.put({ ...row, note });
  }

  return (
    <>
      <h1>Chu trình 7 ngày</h1>
      <p className="muted">Mẫu checklist — tick và ghi chú ngắn theo từng ngày (lưu trên máy).</p>

      <div className="cycle-grid">
        {(days ?? []).map((d) => (
          <div key={d.day} className="card cycle-day">
            <label>
              <input
                type="checkbox"
                checked={d.completed}
                onChange={(e) => void toggle(d.day, e.target.checked)}
              />
              Ngày {d.day}
            </label>
            <div>
              <p className="muted">{DAY_HINTS[d.day]}</p>
              <textarea
                value={d.note}
                onChange={(e) => void updateNote(d.day, e.target.value)}
                placeholder="Ghi chú ngắn cho ngày này..."
                rows={2}
              />
            </div>
          </div>
        ))}
      </div>
    </>
  );
}