import { MapPin, Tag } from 'lucide-react';
import { ArtworkStatusBadge } from './ArtworkStatusBadge.jsx';

export function ArtworkCard({ artwork }) {
  return (
    <article className="group border-t border-[var(--color-line-strong)] pt-4">
      <div className="relative aspect-[4/5] overflow-hidden bg-[rgba(230,223,212,0.7)]">
        <img
          src={artwork.image}
          alt={artwork.title}
          className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.02]"
        />
      </div>

      <div className="mt-4 grid gap-4">
        <div className="flex items-start justify-between gap-4 border-b border-[var(--color-line)] pb-4">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-3">
              <h3 className="font-display text-[2.1rem] leading-[0.95] text-[var(--color-ink)]">
                {artwork.title}
              </h3>
              <ArtworkStatusBadge status={artwork.status} />
            </div>
            <p className="mt-2 text-[13px] uppercase tracking-[0.15em] text-[var(--color-muted)]">
              {artwork.inventoryNumber}
            </p>
            <p className="mt-3 text-sm text-[var(--color-muted)]">
              {artwork.year} • {artwork.medium}
            </p>
          </div>
          <p className="text-sm text-[var(--color-ink)]">{artwork.price}</p>
        </div>

        <p className="text-sm leading-7 text-[var(--color-muted)]">
          {artwork.description}
        </p>

        <div className="grid gap-3 border-t border-[var(--color-line)] pt-4 text-sm text-[var(--color-muted)]">
          <div className="flex items-center gap-2">
            <Tag size={15} />
            <span>{artwork.series}</span>
          </div>
          <div className="flex items-center gap-2">
            <MapPin size={15} />
            <span>{artwork.location}</span>
          </div>
          <div className="flex flex-wrap gap-2 pt-1">
            {artwork.tags.map((tag) => (
              <span
                key={tag}
                className="border border-[var(--color-line)] px-2.5 py-1 text-[11px] uppercase tracking-[0.14em]"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}
