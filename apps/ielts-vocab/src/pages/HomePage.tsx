import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { bundledVocab } from '../data/bundledVocab';
import { getDueQueue } from '../db/database';
import { TOPICS } from '../types';

export function HomePage() {
  const [dueCount, setDueCount] = useState(0);

  useEffect(() => {
    void getDueQueue(500).then((q) => setDueCount(q.length));
  }, []);

  return (
    <>
      <h1>Tổng quan học từ vựng theo ngữ cảnh</h1>
      <p className="muted">
        Cụm học thuật + câu mẫu cố định trong ứng dụng · Ôn SRS (cloze) · Không chấm điểm AI.
      </p>

      <div className="stats card">
        <div className="stat-box">
          <strong>{dueCount}</strong>
          <span className="muted">Thẻ đến hạn hôm nay</span>
        </div>
        <div className="stat-box">
          <strong>{bundledVocab.length}</strong>
          <span className="muted">Mục từ vựng</span>
        </div>
        <div className="stat-box">
          <strong>{TOPICS.length}</strong>
          <span className="muted">Chủ đề</span>
        </div>
      </div>

      <div className="card">
        <h2>Bắt đầu</h2>
        <p>
          <Link to="/study" className="btn primary">
            Vào hàng đợi SRS
          </Link>
        </p>
        <p className="muted">
          Ưu tiên cloze sản xuất (điền cụm). Sau mỗi lần ôn, lịch SM-2 cập nhật trong trình duyệt (Dexie).
        </p>
      </div>
    </>
  );
}