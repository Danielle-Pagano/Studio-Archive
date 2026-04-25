import { Pencil } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { ArtworkStatusBadge } from './ArtworkStatusBadge.jsx';

const columns = [
  { key: 'title', label: 'Title', width: 'minmax(260px, 1.6fr)' },
  { key: 'medium', label: 'Medium', width: 'minmax(200px, 1.2fr)' },
  { key: 'dimensions', label: 'Dimensions', width: 'minmax(130px, 0.8fr)' },
  { key: 'price', label: 'Price', width: 'minmax(110px, 0.7fr)' },
  { key: 'year', label: 'Year', width: 'minmax(90px, 0.55fr)' },
  { key: 'status', label: 'Status', width: 'minmax(140px, 0.8fr)' },
  { key: 'inventory', label: 'Inventory ID', width: 'minmax(150px, 0.9fr)' },
  { key: 'location', label: 'Location / Exhibition', width: 'minmax(220px, 1.2fr)' },
  { key: 'actions', label: 'Actions', width: 'minmax(100px, 0.6fr)' },
];

const tableGrid = columns.map((column) => column.width).join(' ');

export function ArtworkListView({ artworks }) {
  const navigate = useNavigate();

  return (
    <div className="border-y border-[var(--color-line-strong)] bg-[rgba(248,244,237,0.35)]">
      <div className="overflow-x-auto">
        <div className="min-w-[1420px]">
          <div
            className="sticky top-0 z-10 grid border-b border-[rgba(82,65,49,0.08)] bg-[rgba(243,238,230,0.96)] px-5 py-3 backdrop-blur-xl"
            style={{ gridTemplateColumns: tableGrid }}
          >
            {columns.map((column) => (
              <div
                key={column.key}
                className="pr-4 text-xs uppercase tracking-[0.18em] text-[var(--color-muted)]"
              >
                {column.label}
              </div>
            ))}
          </div>

          <div className="divide-y divide-[rgba(82,65,49,0.07)]">
            {artworks.map((artwork) => (
              <div
                key={artwork.id}
                role="button"
                tabIndex={0}
                onClick={() => navigate(`/artworks/${artwork.id}`)}
                onKeyDown={(event) => {
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    navigate(`/artworks/${artwork.id}`);
                  }
                }}
                className="grid w-full items-center px-5 py-3.5 text-left transition hover:bg-[rgba(255,252,247,0.78)] focus:bg-[rgba(255,252,247,0.78)] focus:outline-none"
                style={{ gridTemplateColumns: tableGrid }}
              >
                <div className="flex min-w-0 items-center gap-4 pr-4">
                  <img
                    src={artwork.image}
                    alt={artwork.title}
                    className="h-14 w-14 shrink-0 object-cover"
                  />
                  <div className="min-w-0">
                    <p className="truncate text-[15px] text-[var(--color-ink)]">
                      {artwork.title}
                    </p>
                    <p className="mt-1 truncate text-sm text-[var(--color-muted)]">
                      {artwork.series}
                    </p>
                  </div>
                </div>

                <div className="pr-4 text-sm leading-6 text-[var(--color-muted)]">
                  {artwork.medium}
                </div>
                <div className="pr-4 text-sm text-[var(--color-muted)]">
                  {artwork.dimensions}
                </div>
                <div className="pr-4 text-sm text-[var(--color-ink)]">{artwork.price}</div>
                <div className="pr-4 text-sm text-[var(--color-muted)]">{artwork.year}</div>
                <div className="pr-4">
                  <ArtworkStatusBadge status={artwork.status} />
                </div>
                <div className="pr-4 text-sm text-[var(--color-muted)]">
                  {artwork.inventoryNumber}
                </div>
                <div className="pr-4 text-sm leading-6 text-[var(--color-muted)]">
                  {artwork.location}
                </div>
                <div className="pr-2">
                  <button
                    type="button"
                    onClick={(event) => {
                      event.stopPropagation();
                      navigate(`/artworks/${artwork.id}/edit`);
                    }}
                    className="inline-flex items-center gap-2 border border-[var(--color-line)] bg-[rgba(255,252,247,0.72)] px-3 py-2 text-sm text-[var(--color-muted)] transition hover:text-[var(--color-ink)]"
                  >
                    <Pencil size={14} />
                    Edit
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
