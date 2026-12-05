const QUICK_PROMPTS = [
  "Check investment agreement for guaranteed return clauses",
  "Summarize FINRA Rule 2210 communication requirements",
  "What are the record retention rules?",
  "List critical compliance risks in the portfolio",
];

export function QuickPrompts({ onPrompt }: { onPrompt: (prompt: string) => void }) {
  return (
    <div className="flex flex-wrap justify-center gap-2">
      {QUICK_PROMPTS.map((prompt) => (
        <button
          key={prompt}
          type="button"
          onClick={() => onPrompt(prompt)}
          className="rounded-full border border-line bg-panel px-3 py-1.5 text-xs text-muted hover:bg-selection hover:text-ink focus-visible:outline-2 focus-visible:outline-accent"
        >
          {prompt}
        </button>
      ))}
    </div>
  );
}
