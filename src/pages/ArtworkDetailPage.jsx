import { Link, Navigate, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Pencil, Trash2 } from 'lucide-react';
import { PageHeader } from '../components/ui/PageHeader.jsx';
import { SectionCard } from '../components/ui/SectionCard.jsx';
import { ArtworkStatusBadge } from '../components/artwork/ArtworkStatusBadge.jsx';
import { useArtworks } from '../context/ArtworksContext.jsx';

export function ArtworkDetailPage() {
  const { artworkId } = useParams();
  const navigate = useNavigate();
  const { getArtworkById, isLoading, error, deleteArtwork } = useArtworks();
  const artwork = getArtworkById(artworkId);

  async function handleDelete() {
    if (!window.confirm('Delete this artwork record?')) {
      return;
    }

    await deleteArtwork(artwork.id);
    navigate('/artworks');
  }

  if (isLoading) {
    return (
      <SectionCard className="px-0">
        <p className="text-sm text-[var(--color-muted)]">Loading artwork...</p>
      </SectionCard>
    );
  }

  if (error) {
    return (
      <SectionCard className="px-0">
        <p className="text-sm text-[rgb(126,78,78)]">{error}</p>
      </SectionCard>
    );
  }

  if (!artwork) {
    return <Navigate to="/artworks" replace />;
  }

  return (
    <div className="space-y-8">
      <PageHeader
        eyebrow="Artwork detail"
        title={artwork.title}
        description="A focused view for provenance, location, and studio notes so the work is ready to present or revise without leaving the archive."
        actions={
          <>
            <Link
              to="/artworks"
              className="inline-flex items-center gap-2 border border-[var(--color-line)] bg-[rgba(255,252,247,0.72)] px-4 py-2.5 text-sm text-[var(--color-muted)] transition hover:text-[var(--color-ink)]"
            >
              <ArrowLeft size={16} />
              Back to inventory
            </Link>
            <Link
              to={`/artworks/${artwork.id}/edit`}
              className="inline-flex items-center gap-2 border border-[var(--color-ink)] bg-[var(--color-ink)] px-4 py-2.5 text-sm text-[var(--color-cream)]"
            >
              <Pencil size={16} />
              Edit artwork
            </Link>
            <button
              type="button"
              onClick={handleDelete}
              className="inline-flex items-center gap-2 border border-[var(--color-line)] bg-[rgba(255,252,247,0.72)] px-4 py-2.5 text-sm text-[var(--color-muted)] transition hover:text-[var(--color-ink)]"
            >
              <Trash2 size={16} />
              Delete
            </button>
          </>
        }
      />

      <div className="grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
        <SectionCard className="p-4">
          <img
            src={artwork.image}
            alt={artwork.title}
            className="aspect-[4/5] w-full object-cover"
          />
        </SectionCard>

        <SectionCard>
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-[0.22em] text-[var(--color-muted)]">
                Inventory record
              </p>
              <p className="mt-3 font-display text-3xl text-[var(--color-ink)]">
                {artwork.inventoryNumber}
              </p>
            </div>
            <ArtworkStatusBadge status={artwork.status} />
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2">
            {[
              ['Medium', artwork.medium],
              ['Dimensions', artwork.dimensions],
              ['Price', artwork.price],
              ['Year', artwork.year],
              ['Series', artwork.series],
              ['Location / Exhibition', artwork.currentLocation ?? artwork.location],
            ].map(([label, value]) => (
              <div key={label}>
                <p className="text-xs uppercase tracking-[0.18em] text-[var(--color-muted)]">
                  {label}
                </p>
                <p className="mt-2 text-sm leading-7 text-[var(--color-ink)]">{value}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 border-t border-[var(--color-line)] pt-6">
            <p className="text-xs uppercase tracking-[0.18em] text-[var(--color-muted)]">
              Description
            </p>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-[var(--color-muted)]">
              {artwork.description}
            </p>
          </div>

          {artwork.notes ? (
            <div className="mt-8 border-t border-[var(--color-line)] pt-6">
              <p className="text-xs uppercase tracking-[0.18em] text-[var(--color-muted)]">
                Notes
              </p>
              <p className="mt-3 max-w-2xl text-sm leading-7 text-[var(--color-muted)]">
                {artwork.notes}
              </p>
            </div>
          ) : null}
        </SectionCard>
      </div>
    </div>
  );
}
