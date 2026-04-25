import { useEffect, useState } from 'react';
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Save, Trash2 } from 'lucide-react';
import { PageHeader } from '../components/ui/PageHeader.jsx';
import { SectionCard } from '../components/ui/SectionCard.jsx';
import { useArtworks } from '../context/ArtworksContext.jsx';
import { normalizeArray } from '../utils/normalize.js';
import {
  createShow,
  deleteShow,
  getShow,
  updateShow,
} from '../services/api/shows.js';

const emptyForm = {
  showTitle: '',
  venue: '',
  cityState: '',
  deadline: '',
  entryFee: '',
  status: 'Considering',
  submittedArtworkIds: [],
  contactPerson: '',
};

export function ShowFormPage() {
  const { showId } = useParams();
  const navigate = useNavigate();
  const { artworks, isLoading: artworksLoading } = useArtworks();
  const [form, setForm] = useState(emptyForm);
  const [isLoading, setIsLoading] = useState(Boolean(showId));
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState('');
  const isEditing = Boolean(showId);
  const submittedArtworkIds = normalizeArray(form.submittedArtworkIds);

  useEffect(() => {
    let isMounted = true;

    async function loadShow() {
      if (!showId) {
        setForm(emptyForm);
        setIsLoading(false);
        return;
      }

      setIsLoading(true);
      setError('');

      try {
        const show = await getShow(showId);
        if (isMounted) {
          setForm({
            showTitle: show.showTitle,
            venue: show.venue,
            cityState: show.cityState,
            deadline: show.deadline,
            entryFee: show.entryFee,
            status: show.status,
            submittedArtworkIds: normalizeArray(show.submittedArtworkIds),
            contactPerson: show.contactPerson,
          });
        }
      } catch (loadError) {
        if (isMounted) {
          console.error('Failed to load show.', loadError);
          setError(loadError instanceof Error ? loadError.message : 'Unable to load show.');
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    }

    loadShow();

    return () => {
      isMounted = false;
    };
  }, [showId]);

  function updateField(key, value) {
    setError('');
    setForm((current) => ({
      ...current,
      submittedArtworkIds: normalizeArray(current.submittedArtworkIds),
      [key]: value,
    }));
  }

  function toggleArtworkSelection(artworkId) {
    setError('');
    setForm((current) => ({
      ...current,
      submittedArtworkIds: submittedArtworkIds.includes(artworkId)
        ? submittedArtworkIds.filter((id) => id !== artworkId)
        : [...submittedArtworkIds, artworkId],
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setIsSaving(true);

    try {
      if (isEditing) {
        await updateShow(showId, {
          ...form,
          submittedArtworkIds,
        });
      } else {
        await createShow({
          ...form,
          submittedArtworkIds,
        });
      }
      navigate('/shows');
    } catch (saveError) {
      console.error('Failed to save show.', saveError);
      setError(saveError instanceof Error ? saveError.message : 'Unable to save show.');
    } finally {
      setIsSaving(false);
    }
  }

  async function handleDelete() {
    if (!showId || !window.confirm('Delete this show application?')) {
      return;
    }

    try {
      await deleteShow(showId);
      navigate('/shows');
    } catch (deleteError) {
      console.error('Failed to delete show.', deleteError);
      setError(deleteError instanceof Error ? deleteError.message : 'Unable to delete show.');
    }
  }

  if (!isLoading && isEditing && error === 'Show not found.') {
    return <Navigate to="/shows" replace />;
  }

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow={isEditing ? 'Edit show' : 'Add show'}
        title={isEditing ? 'Update show application' : 'Create a new show application record'}
        description="Capture the opportunity now so deadlines, fees, and submitted works stay visible."
        actions={
          <>
            <Link
              to="/shows"
              className="inline-flex items-center gap-2 border border-[var(--color-line)] bg-[rgba(255,252,247,0.72)] px-4 py-2.5 text-sm text-[var(--color-muted)] transition hover:text-[var(--color-ink)]"
            >
              <ArrowLeft size={16} />
              Cancel
            </Link>
            <button
              type="submit"
              form="show-form"
              disabled={isSaving}
              className="inline-flex items-center gap-2 border border-[var(--color-ink)] bg-[var(--color-ink)] px-4 py-2.5 text-sm font-medium text-[var(--color-cream)] transition hover:opacity-90"
            >
              <Save size={16} />
              {isSaving ? 'Saving...' : 'Save show'}
            </button>
            {isEditing ? (
              <button
                type="button"
                onClick={handleDelete}
                className="inline-flex items-center gap-2 border border-[var(--color-line)] bg-[rgba(255,252,247,0.72)] px-4 py-2.5 text-sm text-[var(--color-muted)] transition hover:text-[var(--color-ink)]"
              >
                <Trash2 size={16} />
                Delete
              </button>
            ) : null}
          </>
        }
      />

      <form id="show-form" onSubmit={handleSubmit}>
        <SectionCard className="px-0">
          {isLoading || artworksLoading ? (
            <div className="pb-5 text-sm text-[var(--color-muted)]">Loading show form...</div>
          ) : null}

          {error ? (
            <div className="pb-5 text-sm text-[rgb(126,78,78)]">{error}</div>
          ) : null}

          <div className="grid gap-5 md:grid-cols-2">
            {[
              ['Show Title', 'showTitle', 'text'],
              ['Venue', 'venue', 'text'],
              ['City/State', 'cityState', 'text'],
              ['Deadline', 'deadline', 'date'],
              ['Entry Fee', 'entryFee', 'text'],
              ['Contact Person', 'contactPerson', 'text'],
            ].map(([label, key, type]) => (
              <label key={key} className="grid gap-2">
                <span className="text-[11px] uppercase tracking-[0.18em] text-[var(--color-muted)]">
                  {label}
                </span>
                <input
                  type={type}
                  value={form[key]}
                  onChange={(event) => updateField(key, event.target.value)}
                  className="border border-[var(--color-line)] bg-[rgba(255,252,247,0.72)] px-4 py-3 text-sm text-[var(--color-ink)] outline-none focus:border-[rgba(125,84,46,0.28)]"
                />
              </label>
            ))}

            <label className="grid gap-2">
              <span className="text-[11px] uppercase tracking-[0.18em] text-[var(--color-muted)]">
                Status
              </span>
              <select
                value={form.status}
                onChange={(event) => updateField('status', event.target.value)}
                className="border border-[var(--color-line)] bg-[rgba(255,252,247,0.72)] px-4 py-3 text-sm text-[var(--color-ink)] outline-none focus:border-[rgba(125,84,46,0.28)]"
              >
                {['Considering', 'Applied', 'Accepted', 'Rejected', 'Waitlisted', 'Withdrawn'].map((status) => (
                  <option key={status} value={status}>
                    {status}
                  </option>
                ))}
              </select>
            </label>

            <div className="grid gap-2 md:col-span-2">
              <span className="text-[11px] uppercase tracking-[0.18em] text-[var(--color-muted)]">
                Submitted Works
              </span>
              <div className="border border-[var(--color-line)] bg-[rgba(255,252,247,0.72)]">
                {artworks.map((artwork) => (
                  <label
                    key={artwork.id}
                    className="flex items-center gap-3 border-b border-[rgba(53,42,31,0.08)] px-4 py-3 text-sm text-[var(--color-ink)] last:border-b-0"
                  >
                    <input
                      type="checkbox"
                      checked={submittedArtworkIds.includes(artwork.id)}
                      onChange={() => toggleArtworkSelection(artwork.id)}
                    />
                    <span>
                      {artwork.title} ({artwork.inventoryNumber})
                    </span>
                  </label>
                ))}
              </div>
            </div>
          </div>
        </SectionCard>
      </form>
    </div>
  );
}
