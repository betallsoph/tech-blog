import { useEffect, useState } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import { CONTEXT_SCENARIOS } from '../data/contextScenarios';
import { ContextHints } from '../components/context/ContextHints';
import { ModelSentenceTabs } from '../components/context/ModelSentenceTabs';
import { ScenarioPicker } from '../components/context/ScenarioPicker';
import { db } from '../db/database';

export function ContextPage() {
  const firstId = CONTEXT_SCENARIOS[0]?.id ?? '';
  const [scenarioId, setScenarioId] = useState(firstId);

  useEffect(() => {
    if (!scenarioId && firstId) setScenarioId(firstId);
    if (scenarioId && !CONTEXT_SCENARIOS.some((s) => s.id === scenarioId) && firstId) {
      setScenarioId(firstId);
    }
  }, [scenarioId, firstId]);

  const scenario = CONTEXT_SCENARIOS.find((s) => s.id === scenarioId);

  const row = useLiveQuery(
    () => (scenarioId ? db.contextAttempts.get(scenarioId) : undefined),
    [scenarioId],
  );
  const [draft, setDraft] = useState('');

  useEffect(() => {
    setDraft(row?.attemptEn ?? '');
  }, [row?.attemptEn, scenarioId]);

  async function save() {
    if (!scenarioId) return;
    await db.contextAttempts.put({
      scenarioId,
      attemptEn: draft,
      updatedAt: new Date().toISOString(),
    });
  }

  if (CONTEXT_SCENARIOS.length === 0) {
    return (
      <>
        <h1>Dịch ngữ cảnh (VI → EN)</h1>
        <p className="muted">
          Đọc đoạn tiếng Việt, viết bản tiếng Anh của bạn, xem gợi ý và câu mẫu — không chấm điểm tự động.
        </p>
        <div className="card">
          <p className="muted">Chưa có tình huống. Cần gộp nhánh dữ liệu <code>contextScenarios</code>.</p>
        </div>
      </>
    );
  }

  if (!scenario) {
    return <p className="muted">Không tìm thấy tình huống.</p>;
  }

  return (
    <>
      <h1>Dịch ngữ cảnh (VI → EN)</h1>
      <p className="muted">
        Đọc ngữ cảnh tiếng Việt, viết bản tiếng Anh, so sánh với câu mẫu — ghi chú lưu trên máy bạn.
      </p>

      <ScenarioPicker scenarioId={scenarioId} onChange={setScenarioId} />

      <div className="context-page-layout">
        <div className="context-main">
          <article className="card context-prompt-card">
            <p className="context-instruction muted">Dịch sang tiếng Anh</p>
            <p className="context-vi">{scenario.contextVi}</p>

            <label htmlFor="context-attempt">Bản dịch của bạn (tiếng Anh)</label>
            <textarea
              id="context-attempt"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder="Viết câu hoặc đoạn tiếng Anh tương đương…"
            />
            <p style={{ marginTop: '0.75rem' }}>
              <button type="button" className="primary" onClick={() => void save()}>
                Lưu bản dịch
              </button>
              {row?.updatedAt && (
                <span className="muted" style={{ marginLeft: '0.75rem' }}>
                  Lưu lần cuối: {new Date(row.updatedAt).toLocaleString('vi-VN')}
                </span>
              )}
            </p>
          </article>

          <ContextHints hints={scenario.hints} />
        </div>

        <ModelSentenceTabs key={scenario.id} sentences={scenario.modelSentences} />
      </div>
    </>
  );
}