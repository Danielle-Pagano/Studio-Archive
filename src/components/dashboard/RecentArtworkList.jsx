import { SectionCard } from '../ui/SectionCard.jsx';

export function RecentArtworkList({ artworks }) {
  return (
    <SectionCard className="px-0">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-[11px] uppercase tracking-[0.22em] text-[var(--color-muted)]">
            Recent Works
          </p>
          <h2 className="mt-2 font-display text-3xl text-[var(--color-ink)]">
            Studio overview
          </h2>
        </div>
      </div>

      <div className="mt-6 border-t border-[var(--color-line)]">
        {artworks.map((artwork) => (
          <div
            key={artwork.id}
            className="flex items-center gap-4 border-b border-[rgba(53,42,31,0.08)] py-4"
          >
            <img
              src={artwork.image}
              alt={artwork.title}
              className="h-20 w-20 object-cover"
            />
            <div className="min-w-0 flex-1">
              <p className="truncate text-base text-[var(--color-ink)]">{artwork.title}</p>
              <p className="mt-1 text-sm text-[var(--color-muted)]">
                {artwork.year} • {artwork.medium}
              </p>
            </div>
            <span className="border border-[var(--color-line)] px-3 py-1 text-[11px] uppercase tracking-[0.16em] text-[var(--color-muted)]">
              {artwork.status}
            </span>
          </div>
        ))}
      </div>
    </SectionCard>
  );
}
