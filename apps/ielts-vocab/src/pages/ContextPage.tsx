import { useEffect, useState } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import { CONTEXT_SCENARIOS } from '../data/contextScenarios';
import type { ContextModelSentence } from '../types';
import { TOPICS } from '../types';
import { db } from '../db/database';

type Pane = 'produce' | 'study';

const DEFAULT_SCENARIO_ID = CONTEXT_SCENARIOS[0]!.id;

export function ContextPage() {
  const [scenarioId, setScenarioId] = useState(DEFAULT_SCENARIO_ID);
  const [pane, setPane] = useState<Pane>('produce');
  const [sentenceTab, setSentenceTab] = useState(0);

  const scenario = CONTEXT_SCENARIOS.find((s) => s.id === scenarioId) ?? CONTEXT_SCENARIOS[0]!;

  const row = useLiveQuery(() => db.contextDrafts.get(scenarioId), [scenarioId]);
  const [draft, setDraft] = useState('');

  useEffect(() => {
    setDraft(row?.userEn ?? '');
  }, [row?.userEn, scenarioId]);

  useEffect(() => {
    setSentenceTab(0);
  }, [scenarioId]);

  const topicLabel = scenario.topicTag
    ? (TOPICS.find((t) => t.id === scenario.topicTag)?.labelVi ?? scenario.topicTag)
    : null;

  async function save() {
    await db.contextDrafts.put({
      scenarioId,
      userEn: draft,
      updatedAt: new Date().toISOString(),
    });
  }

  return (
    <>
      <h1>Ngữ cảnh (VI → EN)</h1>
      <p className="muted">
        Đọc tình huống tiếng Việt, viết phản hồi tiếng Anh — sau đó mở tab câu mẫu để đối chiếu. Không có chấm điểm tự động.
      </p>

      <label className="muted photo-picker-label" htmlFor="scenario-select">
        Chọn tình huống
      </label>
      <div className="photo-tabs" role="tablist" aria-label="Chọn ngữ cảnh">
        {CONTEXT_SCENARIOS.map((s) => (
          <button
            key={s.id}
            type="button"
            role="tab"
            aria-selected={s.id === scenarioId}
            className={s.id === scenarioId ? 'active' : undefined}
            onClick={() => setScenarioId(s.id)}
          >
            {s.labelVi}
          </button>
        ))}
      </div>
      <select
        id="scenario-select"
        className="photo-select"
        value={scenarioId}
        onChange={(e) => setScenarioId(e.target.value)}
        aria-label="Chọn tình huống (danh sách)"
      >
        {CONTEXT_SCENARIOS.map((s) => (
          <option key={s.id} value={s.id}>
            {s.labelVi}
            {s.topicTag ? ` · ${TOPICS.find((t) => t.id === s.topicTag)?.labelVi}` : ''}
          </option>
        ))}
      </select>

      <div className="card">
        <p className="muted" style={{ margin: '0 0 0.5rem' }}>
          {topicLabel && (
            <>
              Chủ đề: <strong>{topicLabel}</strong>
              {' · '}
            </>
          )}
          <span>{scenario.labelEn}</span>
        </p>
        <h2>Tình huống</h2>
        <p className="situation-vi">{scenario.promptVi}</p>
      </div>

      <div className="tabs" role="tablist" aria-label="Chế độ học ngữ cảnh">
        <button
          type="button"
          role="tab"
          aria-selected={pane === 'produce'}
          className={pane === 'produce' ? 'active' : undefined}
          onClick={() => setPane('produce')}
        >
          Viết tiếng Anh
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={pane === 'study'}
          className={pane === 'study' ? 'active' : undefined}
          onClick={() => setPane('study')}
        >
          Câu mẫu
        </button>
      </div>

      {pane === 'produce' ? (
        <div className="card">
          {scenario.hints.length > 0 && (
            <>
              <h2>Gợi ý (không chấm điểm)</h2>
              <ul className="prompt-list">
                {scenario.hints.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            </>
          )}
          <label htmlFor="context-user-en">Bản nháp của bạn (tiếng Anh)</label>
          <textarea
            id="context-user-en"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder="Write your response in English…"
          />
          <p style={{ marginTop: '0.75rem' }}>
            <button type="button" className="primary" onClick={() => void save()}>
              Lưu bản nháp
            </button>
            {row?.updatedAt && (
              <span className="muted" style={{ marginLeft: '0.75rem' }}>
                Lưu lần cuối: {new Date(row.updatedAt).toLocaleString('vi-VN')}
              </span>
            )}
          </p>
        </div>
      ) : (
        <div className="card">
          <p className="muted">Chọn từng tab để đọc câu mẫu tiếng Anh; dòng tiếng Việt ngắn nằm bên dưới.</p>
          <div className="tabs" role="tablist" aria-label="Câu mẫu theo tab">
            {scenario.modelSentences.map((_, i) => (
              <button
                key={i}
                type="button"
                role="tab"
                aria-selected={sentenceTab === i}
                className={sentenceTab === i ? 'active' : undefined}
                onClick={() => setSentenceTab(i)}
              >
                Câu {i + 1}
              </button>
            ))}
          </div>
          <StudySentence sentence={scenario.modelSentences[sentenceTab]!} />
        </div>
      )}
    </>
  );
}

function StudySentence({ sentence }: { sentence: ContextModelSentence }) {
  return (
    <div className="context-model-block">
      <p className="en-line">{sentence.en}</p>
      <p className="vi-line vi-small">{sentence.viSmall}</p>
    </div>
  );
}