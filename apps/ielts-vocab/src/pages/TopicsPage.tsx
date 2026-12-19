import { useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';
import { bundledVocab } from '../data/bundledVocab';
import { TOPICS, type TopicId } from '../types';

export function TopicsPage() {
  const { topicId } = useParams<{ topicId?: string }>();
  const topic = TOPICS.find((t) => t.id === topicId);

  const byTopic = useMemo(() => {
    const map = new Map<TopicId, typeof bundledVocab>();
    for (const t of TOPICS) {
      map.set(t.id, bundledVocab.filter((v) => v.topic === t.id));
    }
    return map;
  }, []);

  if (!topicId) {
    return (
      <>
        <h1>Chủ đề</h1>
        <p className="muted">Mỗi chủ đề có ít nhất 15 cụm — mỗi mục có 3–5 ngữ cảnh kèm dòng tiếng Việt.</p>
        <div className="topic-list">
          {TOPICS.map((t) => {
            const count = byTopic.get(t.id)?.length ?? 0;
            return (
              <div key={t.id} className="topic-row">
                <span>
                  <strong>{t.labelVi}</strong>
                  <span className="muted"> · {t.labelEn}</span>
                </span>
                <Link to={`/topics/${t.id}`}>{count} mục →</Link>
              </div>
            );
          })}
        </div>
      </>
    );
  }

  if (!topic) {
    return <p>Không tìm thấy chủ đề.</p>;
  }

  const items = byTopic.get(topic.id) ?? [];

  return (
    <>
      <p>
        <Link to="/topics">← Tất cả chủ đề</Link>
      </p>
      <h1>{topic.labelVi}</h1>
      <p className="muted">{topic.labelEn}</p>
      {items.map((item) => (
        <article key={item.id} className="card">
          <p>
            <span className="chunk-tag">{item.chunk}</span>{' '}
            <span className="muted">({item.lemma})</span>
          </p>
          <ul style={{ listStyle: 'none', padding: 0, margin: '0.75rem 0 0' }}>
            {item.contexts.map((ctx, i) => (
              <li key={i} style={{ marginBottom: '0.85rem' }}>
                <div className="en-line">{ctx.en}</div>
                <div className="vi-line">{ctx.vi}</div>
              </li>
            ))}
          </ul>
        </article>
      ))}
    </>
  );
}