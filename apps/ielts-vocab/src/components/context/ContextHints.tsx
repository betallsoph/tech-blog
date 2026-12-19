type ContextHintsProps = {
  hints: string[];
};

export function ContextHints({ hints }: ContextHintsProps) {
  if (hints.length === 0) return null;

  return (
    <details className="context-hints card">
      <summary>Gợi ý</summary>
      <ul className="hint-list">
        {hints.map((hint, i) => (
          <li key={i}>{hint}</li>
        ))}
      </ul>
    </details>
  );
}