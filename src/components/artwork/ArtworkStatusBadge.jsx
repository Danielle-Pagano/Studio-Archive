const statusStyles = {
  Available: 'bg-[rgba(82,65,49,0.08)] text-[var(--color-ink)]',
  Sold: 'bg-[rgba(112,108,101,0.16)] text-[rgba(90,86,81,0.9)]',
  Submitted: 'bg-[rgba(132,162,197,0.18)] text-[rgb(77,106,139)]',
  Exhibiting: 'bg-[rgba(198,153,111,0.18)] text-[var(--color-accent-strong)]',
  'In Storage': 'bg-[rgba(130,118,103,0.12)] text-[var(--color-muted)]',
};

export function ArtworkStatusBadge({ status }) {
  return (
    <span
      className={`inline-flex border border-transparent px-2.5 py-1 text-[11px] uppercase tracking-[0.14em] ${
        statusStyles[status] ?? 'bg-[var(--color-panel-strong)] text-[var(--color-muted)]'
      }`}
    >
      {status}
    </span>
  );
}
