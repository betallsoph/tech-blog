import { CONTEXT_SCENARIOS } from '../../data/contextScenarios';

type ScenarioPickerProps = {
  scenarioId: string;
  onChange: (id: string) => void;
};

export function ScenarioPicker({ scenarioId, onChange }: ScenarioPickerProps) {
  const index = CONTEXT_SCENARIOS.findIndex((s) => s.id === scenarioId);
  const total = CONTEXT_SCENARIOS.length;

  function go(delta: number) {
    if (total === 0) return;
    const next = (index + delta + total) % total;
    onChange(CONTEXT_SCENARIOS[next]!.id);
  }

  return (
    <section className="scenario-picker">
      <div className="scenario-nav">
        <button type="button" disabled={total <= 1} onClick={() => go(-1)} aria-label="Tình huống trước">
          ← Trước
        </button>
        <span className="muted scenario-counter" aria-live="polite">
          {total === 0 ? '0 / 0' : `${index + 1} / ${total}`}
        </span>
        <button type="button" disabled={total <= 1} onClick={() => go(1)} aria-label="Tình huống sau">
          Sau →
        </button>
      </div>

      <label className="muted scenario-select-label" htmlFor="scenario-select">
        Chọn tình huống
      </label>
      <select
        id="scenario-select"
        className="scenario-select"
        value={scenarioId}
        disabled={total === 0}
        onChange={(e) => onChange(e.target.value)}
        aria-label="Chọn tình huống (danh sách)"
      >
        {CONTEXT_SCENARIOS.map((s) => (
          <option key={s.id} value={s.id}>
            {s.titleVi}
          </option>
        ))}
      </select>

      {total > 0 && (
        <div className="scenario-chips tabs" role="tablist" aria-label="Danh sách tình huống">
          {CONTEXT_SCENARIOS.map((s) => (
            <button
              key={s.id}
              type="button"
              role="tab"
              aria-selected={s.id === scenarioId}
              className={s.id === scenarioId ? 'active' : undefined}
              onClick={() => onChange(s.id)}
            >
              {s.titleVi}
            </button>
          ))}
        </div>
      )}
    </section>
  );
}