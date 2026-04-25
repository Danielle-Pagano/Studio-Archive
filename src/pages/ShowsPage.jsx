import { Link, useNavigate } from 'react-router-dom';
import { useEffect, useMemo, useState } from 'react';
import { Download, Plus } from 'lucide-react';
import { PageHeader } from '../components/ui/PageHeader.jsx';
import { SectionCard } from '../components/ui/SectionCard.jsx';
import { downloadCsv } from '../utils/csv.js';
import { normalizeArray } from '../utils/normalize.js';
import { listShows } from '../services/api/shows.js';

const columns = [
  ['Show Title', 'minmax(220px, 1.4fr)'],
  ['Venue', 'minmax(180px, 1.1fr)'],
  ['City/State', 'minmax(150px, 0.9fr)'],
  ['Deadline', 'minmax(120px, 0.7fr)'],
  ['Entry Fee', 'minmax(100px, 0.6fr)'],
  ['Status', 'minmax(110px, 0.7fr)'],
  ['Submitted Works', 'minmax(240px, 1.3fr)'],
  ['Contact Person', 'minmax(150px, 0.9fr)'],
];

const tableGrid = columns.map(([, width]) => width).join(' ');

export function ShowsPage() {
  const navigate = useNavigate();
  const [shows, setShows] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let isMounted = true;

    async function load() {
      setIsLoading(true);
      setError('');

      try {
        const data = await listShows();
        if (isMounted) {
          setShows(
            data.map((show) => ({
              ...show,
              submittedArtworkIds: normalizeArray(show.submittedArtworkIds),
              submittedArtworks: normalizeArray(show.submittedArtworks),
            })),
          );
        }
      } catch (loadError) {
        if (isMounted) {
          console.error('Failed to load shows.', loadError);
          setError(loadError instanceof Error ? loadError.message : 'Unable to load shows.');
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    }

    load();

    return () => {
      isMounted = false;
    };
  }, []);

  const normalizedShows = useMemo(
    () =>
      shows.map((show) => ({
        ...show,
        submittedArtworkIds: normalizeArray(show.submittedArtworkIds),
        submittedArtworks: normalizeArray(show.submittedArtworks),
      })),
    [shows],
  );

  function getSubmittedArtworkLabel(show) {
    const submittedArtworks = normalizeArray(show.submittedArtworks);
    if (!submittedArtworks.length) {
      return '';
    }

    return submittedArtworks
      .map((artwork) => `${artwork.title} (${artwork.inventoryNumber})`)
      .join(', ');
  }

  function handleExport() {
    downloadCsv(
      'studio-archive-shows.csv',
      normalizedShows.map((show) => ({
        'Show Title': show.showTitle,
        Venue: show.venue,
        'City/State': show.cityState,
        Deadline: show.deadline,
        'Entry Fee': show.entryFee,
        Status: show.status,
        'Submitted Works': getSubmittedArtworkLabel(show).replaceAll(', ', '; '),
        'Contact Person': show.contactPerson,
      })),
    );
  }

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Shows"
        title="Track applications, deadlines, and venue relationships in one place."
        description="A registrar-style list for what has been submitted, what still needs action, and who is attached to each opportunity."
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
            <Link
              to="/shows/new"
              className="inline-flex items-center gap-2 border border-[var(--color-ink)] bg-[var(--color-ink)] px-4 py-2.5 text-sm font-medium text-white transition hover:bg-[rgba(33,26,21,0.88)] focus:outline-none focus:ring-2 focus:ring-[rgba(33,26,21,0.25)] focus:ring-offset-2"
            >
              <Plus size={16} />
              <span>+ Add show</span>
            </Link>
          </>
        }
      />

      <SectionCard className="px-0">
        <div className="flex items-end justify-between gap-3 border-b border-[var(--color-line)] pb-4">
          <div>
            <p className="text-[11px] uppercase tracking-[0.22em] text-[var(--color-muted)]">
              Show applications
            </p>
            <h2 className="mt-2 font-display text-3xl text-[var(--color-ink)]">
              Submission pipeline
            </h2>
          </div>
          <p className="text-sm text-[var(--color-muted)]">{normalizedShows.length} records</p>
        </div>

        {isLoading ? (
          <div className="pt-6 text-sm text-[var(--color-muted)]">Loading shows...</div>
        ) : null}

        {error ? (
          <div className="pt-6 text-sm text-[rgb(126,78,78)]">{error}</div>
        ) : null}

        {!isLoading && !error ? (
          <div className="mt-6 overflow-x-auto">
          <div className="min-w-[1360px]">
            <div
              className="grid border-b border-[var(--color-line)] pb-3"
              style={{ gridTemplateColumns: tableGrid }}
            >
              {columns.map(([label]) => (
                <div
                  key={label}
                  className="pr-4 text-[11px] uppercase tracking-[0.18em] text-[var(--color-muted)]"
                >
                  {label}
                </div>
              ))}
            </div>

            <div className="divide-y divide-[rgba(53,42,31,0.08)]">
              {normalizedShows.map((show) => (
                <div
                  key={show.id}
                  role="button"
                  tabIndex={0}
                  onClick={() => navigate(`/shows/${show.id}/edit`)}
                  onKeyDown={(event) => {
                    if (event.key === 'Enter' || event.key === ' ') {
                      event.preventDefault();
                      navigate(`/shows/${show.id}/edit`);
                    }
                  }}
                  className="grid items-center py-4 text-sm transition hover:bg-[rgba(255,252,247,0.78)] focus:bg-[rgba(255,252,247,0.78)] focus:outline-none"
                  style={{ gridTemplateColumns: tableGrid }}
                >
                  <div className="pr-4 text-[var(--color-ink)]">{show.showTitle}</div>
                  <div className="pr-4 text-[var(--color-muted)]">{show.venue}</div>
                  <div className="pr-4 text-[var(--color-muted)]">{show.cityState}</div>
                  <div className="pr-4 text-[var(--color-muted)]">{show.deadline}</div>
                  <div className="pr-4 text-[var(--color-ink)]">{show.entryFee}</div>
                  <div className="pr-4">
                    <span className="bg-[var(--color-accent-soft)] px-3 py-1 text-[11px] uppercase tracking-[0.16em] text-[var(--color-accent-strong)]">
                      {show.status}
                    </span>
                  </div>
                  <div className="pr-4 text-[var(--color-muted)]">
                    {getSubmittedArtworkLabel(show)}
                  </div>
                  <div className="pr-4 text-[var(--color-muted)]">{show.contactPerson}</div>
                </div>
              ))}
            </div>
          </div>
          </div>
        ) : null}
      </SectionCard>
    </div>
  );
}
