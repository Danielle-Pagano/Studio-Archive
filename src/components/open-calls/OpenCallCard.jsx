import { ExternalLink, MapPin, NotebookPen } from 'lucide-react';

function formatFee(entryFee) {
  return entryFee === 0 ? 'Free' : `$${entryFee}`;
}

function statusStyles(status) {
  if (status === 'saved') {
    return 'bg-[rgba(198,153,111,0.18)] text-[var(--color-accent-strong)]';
  }

  if (status === 'ignored') {
    return 'bg-[rgba(112,108,101,0.14)] text-[var(--color-muted)]';
  }

  return 'bg-[rgba(132,162,197,0.16)] text-[rgb(77,106,139)]';
}

export function OpenCallCard({ opportunity, onStatusChange }) {
  return (
    <article className="border-t border-[var(--color-line-strong)] py-5">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        <div className="max-w-3xl">
          <div className="flex flex-wrap items-center gap-2">
            <span className="border border-[var(--color-line)] bg-[rgba(255,252,247,0.72)] px-3 py-1 text-[11px] uppercase tracking-[0.14em] text-[var(--color-muted)]">
              {opportunity.opportunityType}
            </span>
            <span
              className={`px-3 py-1 text-[11px] uppercase tracking-[0.14em] ${statusStyles(
                opportunity.status,
              )}`}
            >
              {opportunity.status}
            </span>
            <span className="border border-[var(--color-line)] bg-[rgba(255,252,247,0.72)] px-3 py-1 text-[11px] uppercase tracking-[0.14em] text-[var(--color-ink)]">
              Fit {opportunity.fitScore}
            </span>
          </div>

          <h2 className="mt-4 font-display text-3xl leading-tight text-[var(--color-ink)]">
            {opportunity.title}
          </h2>
          <p className="mt-2 text-sm text-[var(--color-muted)]">
            {opportunity.organization}
          </p>

          <div className="mt-4 flex flex-wrap gap-4 text-sm text-[var(--color-muted)]">
            <span className="inline-flex items-center gap-2">
              <MapPin size={15} />
              {opportunity.city}, {opportunity.state}
            </span>
            <span>Deadline {opportunity.deadline}</span>
            <span>Entry fee {formatFee(opportunity.entryFee)}</span>
            <span>{opportunity.careerLevel}</span>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => onStatusChange(opportunity.id, 'saved')}
            className="border border-[var(--color-line)] bg-[rgba(255,252,247,0.72)] px-4 py-2 text-sm text-[var(--color-muted)] transition hover:text-[var(--color-ink)]"
          >
            Save
          </button>
          <button
            type="button"
            onClick={() => onStatusChange(opportunity.id, 'ignored')}
            className="border border-[var(--color-line)] bg-[rgba(255,252,247,0.72)] px-4 py-2 text-sm text-[var(--color-muted)] transition hover:text-[var(--color-ink)]"
          >
            Ignore
          </button>
          <a
            href={opportunity.applyLink}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 border border-[var(--color-ink)] bg-[var(--color-ink)] px-4 py-2 text-sm text-[var(--color-cream)] transition hover:opacity-90"
          >
            View source
            <ExternalLink size={15} />
          </a>
        </div>
      </div>

      <div className="mt-6 grid gap-5 border-t border-[var(--color-line)] pt-5 lg:grid-cols-[1fr_1fr_0.9fr]">
        <div>
          <p className="text-xs uppercase tracking-[0.18em] text-[var(--color-muted)]">
            Eligibility notes
          </p>
          <p className="mt-3 text-sm leading-7 text-[var(--color-muted)]">
            {opportunity.eligibilityNotes}
          </p>
        </div>

        <div>
          <p className="text-xs uppercase tracking-[0.18em] text-[var(--color-muted)]">
            Medium + source
          </p>
          <p className="mt-3 text-sm leading-7 text-[var(--color-muted)]">
            {opportunity.medium}
          </p>
          <p className="mt-3 text-sm text-[var(--color-ink)]">
            Source website: {opportunity.sourceWebsite}
          </p>
        </div>

        <div className="border-l border-[var(--color-line)] pl-4">
          <div className="flex items-center gap-2 text-[var(--color-muted)]">
            <NotebookPen size={16} />
            <p className="text-xs uppercase tracking-[0.18em]">Notes</p>
          </div>
          <p className="mt-3 text-sm leading-7 text-[var(--color-muted)]">
            {opportunity.notes}
          </p>
        </div>
      </div>
    </article>
  );
}
