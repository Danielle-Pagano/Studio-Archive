import { ArrowUpRight } from 'lucide-react';
import { SectionCard } from '../ui/SectionCard.jsx';

export function StatCard({ label, value, note }) {
  return (
    <SectionCard className="border-t-0 px-0 pt-0">
      <div className="grid gap-4 border-b border-[var(--color-line)] pb-4">
        <p className="text-[11px] uppercase tracking-[0.22em] text-[var(--color-muted)]">
          {label}
        </p>
        <div className="flex items-end justify-between gap-4">
          <p className="font-display text-5xl leading-none text-[var(--color-ink)]">
            {value}
          </p>
          <div className="border border-[var(--color-line)] p-2 text-[var(--color-muted)]">
            <ArrowUpRight size={16} />
          </div>
        </div>
      </div>
      <p className="pt-4 text-sm leading-6 text-[var(--color-muted)]">{note}</p>
    </SectionCard>
  );
}
