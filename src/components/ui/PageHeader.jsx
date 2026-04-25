export function PageHeader({ eyebrow, title, description, actions }) {
  return (
    <div className="flex flex-col gap-6 border-b border-[var(--color-line-strong)] pb-6 lg:flex-row lg:items-end lg:justify-between">
      <div className="max-w-3xl">
        {eyebrow ? (
          <p className="text-[11px] uppercase tracking-[0.26em] text-[var(--color-muted)]">
            {eyebrow}
          </p>
        ) : null}
        <h1 className="mt-3 max-w-4xl font-display text-5xl leading-[0.98] text-[var(--color-ink)] sm:text-6xl">
          {title}
        </h1>
        <p className="mt-4 max-w-2xl text-sm leading-7 text-[var(--color-muted)] sm:text-[15px]">
          {description}
        </p>
      </div>
      {actions ? <div className="flex shrink-0 flex-wrap items-center gap-2">{actions}</div> : null}
    </div>
  );
}
