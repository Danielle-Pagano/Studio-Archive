import { useEffect, useMemo, useState } from 'react';
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, ImagePlus, RefreshCcw, Save } from 'lucide-react';
import { PageHeader } from '../components/ui/PageHeader.jsx';
import { SectionCard } from '../components/ui/SectionCard.jsx';
import { useArtworks } from '../context/ArtworksContext.jsx';
import {
  getArtistInitials,
  isDuplicateInventoryId,
} from '../utils/inventory.js';

const statusOptions = [
  'Available',
  'Sold',
  'Submitted',
  'Accepted',
  'Exhibiting',
  'In Storage',
  'Gifted',
  'Archived',
];

function createEmptyForm() {
  return {
    title: '',
    image: '',
    year: '2026',
    medium: '',
    dimensions: '',
    price: '',
    status: 'Available',
    series: '',
    inventoryNumber: '',
    currentLocation: '',
    description: '',
    notes: '',
  };
}

export function ArtworkFormPage() {
  const { artworkId } = useParams();
  const navigate = useNavigate();
  const {
    artworks,
    profile,
    addArtwork,
    updateArtwork,
    getArtworkById,
    generateInventoryNumber,
    isLoading,
    error,
    clearError,
  } = useArtworks();
  const existingArtwork = artworkId ? getArtworkById(artworkId) : null;
  const isEditing = Boolean(existingArtwork);

  const [formData, setFormData] = useState(() =>
    existingArtwork
      ? {
          title: existingArtwork.title,
          image: existingArtwork.image,
          year: String(existingArtwork.year),
          medium: existingArtwork.medium,
          dimensions: existingArtwork.dimensions,
          price: existingArtwork.price,
          status: existingArtwork.status,
          series: existingArtwork.series,
          inventoryNumber: existingArtwork.inventoryNumber,
          currentLocation: existingArtwork.currentLocation ?? existingArtwork.location ?? '',
          description: existingArtwork.description ?? '',
          notes: existingArtwork.notes ?? '',
        }
      : createEmptyForm(),
  );
  const [inventoryManuallyEdited, setInventoryManuallyEdited] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [suggestedInventoryId, setSuggestedInventoryId] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const [isGeneratingInventory, setIsGeneratingInventory] = useState(false);

  if (!isLoading && artworkId && !existingArtwork) {
    return <Navigate to="/artworks" replace />;
  }

  useEffect(() => {
    setFormData(
      existingArtwork
        ? {
            title: existingArtwork.title,
            image: existingArtwork.image,
            year: String(existingArtwork.year),
            medium: existingArtwork.medium,
            dimensions: existingArtwork.dimensions,
            price: existingArtwork.price,
            status: existingArtwork.status,
            series: existingArtwork.series,
            inventoryNumber: existingArtwork.inventoryNumber,
            currentLocation: existingArtwork.currentLocation ?? existingArtwork.location ?? '',
            description: existingArtwork.description ?? '',
            notes: existingArtwork.notes ?? '',
          }
        : createEmptyForm(),
    );
    setInventoryManuallyEdited(false);
    setSubmitError('');
    clearError();
  }, [existingArtwork]);

  const hasDuplicateInventoryId = useMemo(
    () =>
      Boolean(formData.inventoryNumber) &&
      isDuplicateInventoryId({
        inventoryNumber: formData.inventoryNumber,
        artworks,
        excludeArtworkId: existingArtwork?.id,
      }),
    [artworks, existingArtwork?.id, formData.inventoryNumber],
  );

  useEffect(() => {
    let isMounted = true;

    async function loadSuggestedInventoryId() {
      if (!formData.year) {
        if (isMounted) {
          setSuggestedInventoryId('');
        }
        return;
      }

      setIsGeneratingInventory(true);

      try {
        const inventoryNumber = await generateInventoryNumber({
          year: Number(formData.year),
          excludeArtworkId: existingArtwork?.id,
        });

        if (isMounted) {
          setSuggestedInventoryId(inventoryNumber);
          if (!inventoryManuallyEdited) {
            setFormData((current) => ({
              ...current,
              inventoryNumber,
            }));
          }
        }
      } catch {
        if (isMounted) {
          setSuggestedInventoryId('');
        }
      } finally {
        if (isMounted) {
          setIsGeneratingInventory(false);
        }
      }
    }

    loadSuggestedInventoryId();

    return () => {
      isMounted = false;
    };
  }, [existingArtwork?.id, formData.year, generateInventoryNumber, inventoryManuallyEdited]);

  function updateField(key, value) {
    setSubmitError('');
    clearError();
    setFormData((current) => ({
      ...current,
      [key]: value,
    }));
  }

  function handleImageChange(event) {
    const file = event.target.files?.[0];

    if (!file) {
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      setSubmitError('');
      updateField('image', String(reader.result));
    };
    reader.readAsDataURL(file);
  }

  async function handleSubmit(event) {
    event.preventDefault();

    if (!formData.title.trim() || !formData.year.trim() || !formData.medium.trim()) {
      setSubmitError('Title, year, and medium are required.');
      return;
    }

    if (hasDuplicateInventoryId) {
      setSubmitError('Inventory ID must be unique.');
      return;
    }

    const artworkPayload = {
      ...formData,
      year: Number(formData.year),
      inventoryNumber: formData.inventoryNumber.trim().toUpperCase(),
      currentLocation: formData.currentLocation.trim(),
      location: formData.currentLocation.trim(),
      title: formData.title.trim(),
      medium: formData.medium.trim(),
      dimensions: formData.dimensions.trim(),
      price: formData.price.trim(),
      series: formData.series.trim(),
      description: formData.description.trim(),
      notes: formData.notes.trim(),
      tags: existingArtwork?.tags ?? [],
    };

    setIsSaving(true);

    try {
      const savedArtwork = isEditing
        ? await updateArtwork(existingArtwork.id, artworkPayload)
        : await addArtwork(artworkPayload);

      navigate(`/artworks/${savedArtwork.id}`);
    } catch (saveError) {
      setSubmitError(
        saveError instanceof Error ? saveError.message : 'Unable to save artwork.',
      );
    } finally {
      setIsSaving(false);
    }
  }

  if (isLoading) {
    return (
      <SectionCard className="px-0">
        <p className="text-sm text-[var(--color-muted)]">Loading artwork form...</p>
      </SectionCard>
    );
  }

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow={isEditing ? 'Edit artwork' : 'Add artwork'}
        title={isEditing ? `Update ${existingArtwork.title}` : 'Add a new artwork record'}
        description="Capture the essentials now so the piece is ready to track, present, and edit without leaving the flow."
        actions={
          <>
            <Link
              to={isEditing ? `/artworks/${existingArtwork.id}` : '/artworks'}
              className="inline-flex items-center gap-2 border border-[var(--color-line)] bg-[rgba(255,252,247,0.72)] px-4 py-2.5 text-sm text-[var(--color-muted)] transition hover:text-[var(--color-ink)]"
            >
              <ArrowLeft size={16} />
              Cancel
            </Link>
            <button
              type="submit"
              form="artwork-form"
              disabled={isSaving}
              className="inline-flex items-center gap-2 border border-[var(--color-ink)] bg-[var(--color-ink)] px-4 py-2.5 text-sm text-[var(--color-cream)] transition hover:opacity-90"
            >
              <Save size={16} />
              {isSaving ? 'Saving...' : 'Save artwork'}
            </button>
          </>
        }
      />

      <form
        id="artwork-form"
        onSubmit={handleSubmit}
        className="grid gap-6 xl:grid-cols-[0.9fr_1.1fr]"
      >
        <SectionCard className="px-0">
          <div className="grid gap-5">
            <div className="border-b border-[var(--color-line)] pb-4">
              <p className="text-[11px] uppercase tracking-[0.22em] text-[var(--color-muted)]">
                Artwork image
              </p>
              <div className="mt-4 aspect-[4/5] overflow-hidden bg-[rgba(230,223,212,0.7)]">
                {formData.image ? (
                  <img
                    src={formData.image}
                    alt={formData.title || 'Artwork preview'}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center text-sm text-[var(--color-muted)]">
                    Upload a studio image or documentation still.
                  </div>
                )}
              </div>
            </div>

            <label className="grid gap-2">
              <span className="text-[11px] uppercase tracking-[0.18em] text-[var(--color-muted)]">
                Image upload
              </span>
              <span className="inline-flex cursor-pointer items-center gap-2 border border-[var(--color-line)] bg-[rgba(255,252,247,0.72)] px-4 py-3 text-sm text-[var(--color-muted)] transition hover:text-[var(--color-ink)]">
                <ImagePlus size={16} />
                Choose image
                <input type="file" accept="image/*" className="hidden" onChange={handleImageChange} />
              </span>
            </label>

            <div className="border-t border-[var(--color-line)] pt-4">
              <p className="text-[11px] uppercase tracking-[0.18em] text-[var(--color-muted)]">
                Artist profile
              </p>
              <p className="mt-2 text-sm text-[var(--color-ink)]">{profile.artistName}</p>
              <p className="mt-2 text-sm text-[var(--color-muted)]">
                Inventory IDs use initials from this mock profile: {getArtistInitials(profile)}.
              </p>
            </div>
          </div>
        </SectionCard>

        <SectionCard className="px-0">
          <div className="grid gap-6">
            <div className="grid gap-5 md:grid-cols-2">
              {[
                ['Title', 'title', 'text', 'Salt Light Study'],
                ['Year', 'year', 'number', '2026'],
                ['Medium', 'medium', 'text', 'Oil and cold wax on panel'],
                ['Dimensions', 'dimensions', 'text', '36 x 48 in'],
                ['Price', 'price', 'text', '$3,800'],
                ['Series', 'series', 'text', 'Tidal Memory'],
                ['Current location', 'currentLocation', 'text', 'Studio wall A3'],
              ].map(([label, key, type, placeholder]) => (
                <label key={key} className="grid gap-2">
                  <span className="text-[11px] uppercase tracking-[0.18em] text-[var(--color-muted)]">
                    {label}
                  </span>
                  <input
                    type={type}
                    value={formData[key]}
                    onChange={(event) => updateField(key, event.target.value)}
                    placeholder={placeholder}
                    className="border border-[var(--color-line)] bg-[rgba(255,252,247,0.72)] px-4 py-3 text-sm text-[var(--color-ink)] outline-none transition placeholder:text-[var(--color-muted)] focus:border-[rgba(125,84,46,0.28)]"
                  />
                </label>
              ))}

              <label className="grid gap-2">
                <span className="text-[11px] uppercase tracking-[0.18em] text-[var(--color-muted)]">
                  Status
                </span>
                <select
                  value={formData.status}
                  onChange={(event) => updateField('status', event.target.value)}
                  className="border border-[var(--color-line)] bg-[rgba(255,252,247,0.72)] px-4 py-3 text-sm text-[var(--color-ink)] outline-none transition focus:border-[rgba(125,84,46,0.28)]"
                >
                  {statusOptions.map((status) => (
                    <option key={status} value={status}>
                      {status}
                    </option>
                  ))}
                </select>
              </label>

              <div className="grid gap-2 md:col-span-2">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-[11px] uppercase tracking-[0.18em] text-[var(--color-muted)]">
                    Inventory ID
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setInventoryManuallyEdited(false);
                      updateField('inventoryNumber', suggestedInventoryId);
                    }}
                    className="inline-flex items-center gap-2 border border-[var(--color-line)] bg-[rgba(255,252,247,0.72)] px-3 py-1.5 text-xs uppercase tracking-[0.14em] text-[var(--color-muted)] transition hover:text-[var(--color-ink)]"
                  >
                    <RefreshCcw size={12} />
                    {isGeneratingInventory ? 'Generating...' : 'Use suggested ID'}
                  </button>
                </div>
                <input
                  value={formData.inventoryNumber}
                  onChange={(event) => {
                    setInventoryManuallyEdited(true);
                    updateField('inventoryNumber', event.target.value.toUpperCase());
                  }}
                  placeholder={
                    suggestedInventoryId || `${getArtistInitials(profile)}-${formData.year}-001`
                  }
                  className="border border-[var(--color-line)] bg-[rgba(255,252,247,0.72)] px-4 py-3 text-sm text-[var(--color-ink)] outline-none transition placeholder:text-[var(--color-muted)] focus:border-[rgba(125,84,46,0.28)]"
                />
                <p className="text-sm text-[var(--color-muted)]">
                  Suggested: {suggestedInventoryId || 'Enter a year to generate an ID'}.
                  Manual overrides are allowed.
                </p>
                {hasDuplicateInventoryId ? (
                  <p className="text-sm text-[rgb(126,78,78)]">
                    This inventory ID is already in use.
                  </p>
                ) : null}
              </div>
            </div>

            <label className="grid gap-2">
              <span className="text-[11px] uppercase tracking-[0.18em] text-[var(--color-muted)]">
                Description
              </span>
              <textarea
                rows={5}
                value={formData.description}
                onChange={(event) => updateField('description', event.target.value)}
                placeholder="Short public-facing description of the work."
                className="border border-[var(--color-line)] bg-[rgba(255,252,247,0.72)] px-4 py-3 text-sm leading-7 text-[var(--color-ink)] outline-none transition placeholder:text-[var(--color-muted)] focus:border-[rgba(125,84,46,0.28)]"
              />
            </label>

            <label className="grid gap-2">
              <span className="text-[11px] uppercase tracking-[0.18em] text-[var(--color-muted)]">
                Notes
              </span>
              <textarea
                rows={4}
                value={formData.notes}
                onChange={(event) => updateField('notes', event.target.value)}
                placeholder="Private studio notes, collector follow-up reminders, or install context."
                className="border border-[var(--color-line)] bg-[rgba(255,252,247,0.72)] px-4 py-3 text-sm leading-7 text-[var(--color-ink)] outline-none transition placeholder:text-[var(--color-muted)] focus:border-[rgba(125,84,46,0.28)]"
              />
            </label>

            {submitError ? (
              <p className="border-l-2 border-[rgb(126,78,78)] pl-3 text-sm text-[rgb(126,78,78)]">
                {submitError}
              </p>
            ) : null}

            {error ? (
              <p className="border-l-2 border-[rgb(126,78,78)] pl-3 text-sm text-[rgb(126,78,78)]">
                {error}
              </p>
            ) : null}

            <div className="flex flex-wrap items-center gap-3 border-t border-[var(--color-line)] pt-4">
              <Link
                to={isEditing ? `/artworks/${existingArtwork.id}` : '/artworks'}
                className="inline-flex items-center gap-2 border border-[var(--color-line)] bg-[rgba(255,252,247,0.72)] px-4 py-2.5 text-sm text-[var(--color-muted)] transition hover:text-[var(--color-ink)]"
              >
                Cancel
              </Link>
              <button
                type="submit"
                disabled={isSaving}
                className="inline-flex items-center gap-2 border border-[var(--color-ink)] bg-[var(--color-ink)] px-4 py-2.5 text-sm text-[var(--color-cream)] transition hover:opacity-90"
              >
                <Save size={16} />
                {isSaving ? 'Saving...' : 'Save artwork'}
              </button>
            </div>
          </div>
        </SectionCard>
      </form>
    </div>
  );
}
