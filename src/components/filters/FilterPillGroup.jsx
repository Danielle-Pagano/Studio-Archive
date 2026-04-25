export function FilterPillGroup({ label, options, value, onChange }) {
  return (
    <div>
      <p className="text-[11px] uppercase tracking-[0.22em] text-[var(--color-muted)]">
        {label}
      </p>
      <div className="mt-3 flex flex-wrap gap-2">
        {options.map((option) => {
          const isActive = option === value;

          return (
            <button
              key={option}
              type="button"
              onClick={() => onChange(option)}
              className={`border px-3 py-2 text-sm transition ${
                isActive
                  ? 'border-[var(--color-ink)] bg-[var(--color-ink)] text-[var(--color-cream)]'
                  : 'border-[var(--color-line)] bg-[rgba(255,252,247,0.72)] text-[var(--color-muted)] hover:text-[var(--color-ink)]'
              }`}
            >
              {option}
            </button>
          );
        })}
      </div>
    </div>
  );
}
