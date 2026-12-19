import { useCallback, useEffect, useState } from 'react';
import { vocabById } from '../data/bundledVocab';
import { db, getDueQueue } from '../db/database';
import { qualityFromCloze, reviewSm2 } from '../srs/sm2';
import type { SrsCard } from '../types';

function normalize(s: string): string {
  return s.trim().toLowerCase().replace(/\s+/g, ' ');
}

function clozeDisplay(template: string): string {
  return template.replace('___', '______');
}

export function StudyPage() {
  const [queue, setQueue] = useState<SrsCard[]>([]);
  const [index, setIndex] = useState(0);
  const [answer, setAnswer] = useState('');
  const [revealed, setRevealed] = useState(false);
  const [feedback, setFeedback] = useState<'ok' | 'partial' | 'bad' | null>(null);

  const load = useCallback(async () => {
    const q = await getDueQueue(50);
    setQueue(q);
    setIndex(0);
    setAnswer('');
    setRevealed(false);
    setFeedback(null);
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  const card = queue[index];
  const item = card ? vocabById[card.itemId] : undefined;

  async function submitGrade(correct: boolean, partial: boolean) {
    if (!card) return;
    const q = qualityFromCloze(correct, partial);
    const updated = reviewSm2(card, q);
    await db.srsCards.put(updated);
    const next = index + 1;
    if (next >= queue.length) {
      await load();
    } else {
      setIndex(next);
      setAnswer('');
      setRevealed(false);
      setFeedback(null);
    }
  }

  function checkAnswer() {
    if (!item) return;
    const norm = normalize(answer);
    const expected = normalize(item.clozeAnswer);
    const lemma = normalize(item.lemma);
    let kind: 'ok' | 'partial' | 'bad' = 'bad';
    if (norm === expected) kind = 'ok';
    else if (norm.includes(lemma) || expected.includes(norm)) kind = 'partial';
    setFeedback(kind);
    setRevealed(true);
  }

  if (!card || !item) {
    return (
      <>
        <h1>Học (SRS)</h1>
        <div className="card">
          <p>Không còn thẻ đến hạn hôm nay — quay lại sau hoặc duyệt chủ đề để đọc ngữ cảnh.</p>
          <button type="button" onClick={() => void load()}>
            Tải lại hàng đợi
          </button>
        </div>
      </>
    );
  }

  return (
    <>
      <h1>Học (SRS) — cloze</h1>
      <p className="muted">
        Thẻ {index + 1}/{queue.length} · SM-2 · Điền cụm chính xác càng tốt
      </p>

      <div className="card">
        <p className="chunk-tag">{item.lemma}</p>
        <p style={{ fontSize: '1.05rem', margin: '1rem 0' }}>{clozeDisplay(item.clozeEn)}</p>

        <div className="cloze-input">
          <label htmlFor="cloze-answer">Câu trả lời của bạn</label>
          <input
            id="cloze-answer"
            type="text"
            value={answer}
            onChange={(e) => setAnswer(e.target.value)}
            disabled={revealed}
            autoComplete="off"
          />
        </div>

        {!revealed ? (
          <button type="button" className="primary" onClick={checkAnswer}>
            Kiểm tra
          </button>
        ) : (
          <>
            {feedback && (
              <div className={`feedback ${feedback === 'ok' ? 'ok' : 'bad'}`}>
                {feedback === 'ok' && 'Khớp cụm đầy đủ.'}
                {feedback === 'partial' && 'Gần đúng — xem đáp án và ôn lại.'}
                {feedback === 'bad' && 'Chưa khớp — xem đáp án.'}
              </div>
            )}
            <p>
              <strong>Đáp án:</strong> {item.clozeAnswer}
            </p>
            <h2>Ngữ cảnh (một câu)</h2>
            <ContextPeek item={item} />
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginTop: '1rem' }}>
              <button type="button" className="primary" onClick={() => void submitGrade(true, false)}>
                Nhớ tốt
              </button>
              <button type="button" onClick={() => void submitGrade(false, true)}>
                Khó / một phần
              </button>
              <button type="button" onClick={() => void submitGrade(false, false)}>
                Quên
              </button>
            </div>
          </>
        )}
      </div>
    </>
  );
}

function ContextPeek({ item }: { item: { contexts: { en: string; vi: string }[] } }) {
  const ctx = item.contexts[0];
  return (
    <p>
      <span className="en-line">{ctx.en}</span>
      <br />
      <span className="vi-line">{ctx.vi}</span>
    </p>
  );
}
