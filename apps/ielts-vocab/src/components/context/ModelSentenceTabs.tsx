import { useState } from 'react';
import type { ContextModelSentence } from '../../data/contextScenarios';

type ModelSentenceTabsProps = {
  sentences: ContextModelSentence[];
};

export function ModelSentenceTabs({ sentences }: ModelSentenceTabsProps) {
  const [activeId, setActiveId] = useState(sentences[0]?.id ?? '');

  if (sentences.length === 0) {
    return (
      <div className="context-models card">
        <h2 className="context-models-title">Câu mẫu</h2>
        <p className="muted">Chưa có câu mẫu cho tình huống này.</p>
      </div>
    );
  }

  const active = sentences.find((s) => s.id === activeId) ?? sentences[0]!;

  return (
    <div className="context-models card">
      <h2 className="context-models-title">Câu mẫu</h2>
      <div className="tabs context-model-tabs" role="tablist" aria-label="Câu mẫu tham khảo">
        {sentences.map((s) => (
          <button
            key={s.id}
            type="button"
            role="tab"
            aria-selected={s.id === active.id}
            className={s.id === active.id ? 'active' : undefined}
            onClick={() => setActiveId(s.id)}
          >
            {s.labelVi}
          </button>
        ))}
      </div>
      <div className="context-model-body" role="tabpanel">
        <div className="en-line">{active.en}</div>
        <div className="vi-line">{active.vi}</div>
      </div>
    </div>
  );
}