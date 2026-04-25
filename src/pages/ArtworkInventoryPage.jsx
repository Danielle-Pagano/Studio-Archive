import { Link } from 'react-router-dom';
import { useMemo, useState } from 'react';
import { Download, Grid2x2, Plus, Rows3 } from 'lucide-react';
import { PageHeader } from '../components/ui/PageHeader.jsx';
import { SectionCard } from '../components/ui/SectionCard.jsx';
import { FilterPillGroup } from '../components/filters/FilterPillGroup.jsx';
import { ArtworkCard } from '../components/artwork/ArtworkCard.jsx';
import { ArtworkListView } from '../components/artwork/ArtworkListView.jsx';
import { useArtworks } from '../context/ArtworksContext.jsx';
import { downloadCsv } from '../utils/csv.js';

const statusOptions = ['All', 'Available', 'Submitted', 'Exhibiting', 'Sold', 'In Storage'];

export function ArtworkInventoryPage() {
  const { artworks, isLoading, error } = useArtworks();
  const [status, setStatus] = useState('All');
  const [year, setYear] = useState('All');
  const [medium, setMedium] = useState('All');
  const [view, setView] = useState('list');

  const yearOptions = useMemo(
    () => ['All', ...new Set(artworks.map((artwork) => String(artwork.year)))],
    [artworks],
  );

  const mediumOptions = useMemo(
    () => ['All', ...new Set(artworks.map((artwork) => artwork.medium).filter(Boolean))],
    [artworks],
  );

  const filteredArtworks = useMemo(() => {
    return artworks.filter((artwork) => {
      const statusMatch = status === 'All' || artwork.status === status;
      const yearMatch = year === 'All' || String(artwork.year) === year;
      const mediumMatch =
        medium === 'All' ||
        artwork.medium.toLowerCase().includes(medium.toLowerCase());

      return statusMatch && yearMatch && mediumMatch;
    });
  }, [medium, status, year]);

  function handleExport() {
    downloadCsv(
      'studio-archive-artworks.csv',
      filteredArtworks.map((artwork) => ({
        Title: artwork.title,
        Medium: artwork.medium,
        Dimensions: artwork.dimensions,
        Price: artwork.price,
        Year: artwork.year,
        Status: artwork.status,
        'Inventory ID': artwork.inventoryNumber,
        'Location / Exhibition': artwork.currentLocation ?? artwork.location,
      })),
    );
  }

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Artwork inventory"
        title="An image-first archive built for the way artists actually track work."
        description="Scan inventory quickly in a dense admin-first list, then switch to the card gallery when you want a more visual read on the work."
        actions={
          <>
            <button
              type="button"
              onClick={handleExport}
              className="inline-flex items-center gap-2 border border-[var(--color-line)] bg-[rgba(255,252,247,0.72)] px-4 py-2.5 text-sm font-medium text-[var(--color-ink)] transition hover:text-[var(--color-ink)]"
            >
              <Download size={16} />
              Export CSV
            </button>
            <div className="inline-flex border border-[var(--color-line)] bg-[rgba(255,252,247,0.72)] p-1">
              <button
                type="button"
                onClick={() => setView('list')}
                className={`inline-flex items-center gap-2 px-3.5 py-2 ${
                  view === 'list'
                    ? 'bg-[var(--color-ink)] text-[var(--color-cream)]'
                    : 'text-[var(--color-muted)]'
                }`}
                aria-label="List view"
              >
                <Rows3 size={16} />
                <span className="hidden sm:inline">List</span>
              </button>
              <button
                type="button"
                onClick={() => setView('grid')}
                className={`inline-flex items-center gap-2 px-3.5 py-2 ${
                  view === 'grid'
                    ? 'bg-[var(--color-ink)] text-[var(--color-cream)]'
                    : 'text-[var(--color-muted)]'
                }`}
                aria-label="Grid view"
              >
                <Grid2x2 size={16} />
                <span className="hidden sm:inline">Grid</span>
              </button>
            </div>
            <Link
              to="/artworks/new"
              className="inline-flex items-center gap-2 border border-[var(--color-ink)] bg-[var(--color-ink)] px-4 py-2.5 text-sm font-medium text-[var(--color-cream)] transition hover:opacity-90"
            >
              <Plus size={16} />
              New artwork
            </Link>
          </>
        }
      />

      <SectionCard>
        <div className="grid gap-6 xl:grid-cols-[1fr_1fr_1fr_auto] xl:items-end">
          <FilterPillGroup
            label="Status"
            options={statusOptions}
            value={status}
            onChange={setStatus}
          />
          <FilterPillGroup
            label="Year"
            options={yearOptions}
            value={year}
            onChange={setYear}
          />
          <FilterPillGroup
            label="Medium"
            options={mediumOptions}
            value={medium}
            onChange={setMedium}
          />
          <div className="border-l border-[var(--color-line)] pl-5 py-2">
            <p className="text-[11px] uppercase tracking-[0.18em] text-[var(--color-muted)]">
              Showing
            </p>
            <p className="mt-1 font-display text-4xl text-[var(--color-ink)]">
              {filteredArtworks.length}
            </p>
          </div>
        </div>
      </SectionCard>

      {isLoading ? (
        <SectionCard className="px-0">
          <p className="text-sm text-[var(--color-muted)]">Loading artworks...</p>
        </SectionCard>
      ) : null}

      {error ? (
        <SectionCard className="px-0">
          <p className="text-sm text-[rgb(126,78,78)]">{error}</p>
        </SectionCard>
      ) : null}

      {!isLoading && !error && view === 'list' ? (
        <ArtworkListView artworks={filteredArtworks} />
      ) : null}

      {!isLoading && !error && view === 'grid' ? (
        <section className="grid gap-6 md:grid-cols-2 2xl:grid-cols-3">
          {filteredArtworks.map((artwork) => (
            <ArtworkCard key={artwork.id} artwork={artwork} />
          ))}
        </section>
      ) : null}
    </div>
  );
}
