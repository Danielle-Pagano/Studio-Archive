import { CalendarDays } from 'lucide-react';
import { SectionCard } from '../ui/SectionCard.jsx';

export function DeadlineList({ items }) {
  return (
    <SectionCard className="px-0">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-[11px] uppercase tracking-[0.22em] text-[var(--color-muted)]">
            Upcoming Deadlines
          </p>
          <h2 className="mt-2 font-display text-3xl text-[var(--color-ink)]">
            Exhibition pipeline
          </h2>
        </div>
        <div className="border border-[var(--color-line)] p-3 text-[var(--color-muted)]">
          <CalendarDays size={18} />
        </div>
      </div>

      <div className="mt-6 border-t border-[var(--color-line)]">
        {items.map((item) => (
          <div
            key={item.id}
            className="flex flex-col gap-4 border-b border-[rgba(53,42,31,0.08)] py-4 sm:flex-row sm:items-center sm:justify-between"
          >
            <div>
              <p className="text-base text-[var(--color-ink)]">{item.title}</p>
              <p className="mt-1 text-sm text-[var(--color-muted)]">
                {item.venue} • {item.city}
              </p>
            </div>
            <div className="flex items-center gap-3">
              <span className="bg-[var(--color-accent-soft)] px-3 py-1 text-[11px] uppercase tracking-[0.16em] text-[var(--color-accent-strong)]">
                {item.status}
              </span>
              <span className="text-sm text-[var(--color-muted)]">{item.date}</span>
            </div>
          </div>
        ))}
      </div>
    </SectionCard>
  );
}
