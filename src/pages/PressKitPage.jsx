import { useMemo, useState } from 'react';
import { Download, Sparkles } from 'lucide-react';
import { PageHeader } from '../components/ui/PageHeader.jsx';
import { SectionCard } from '../components/ui/SectionCard.jsx';
import { useArtworks } from '../context/ArtworksContext.jsx';
import { exhibitions } from '../data/demo/exhibitions.js';
import { downloadCsv } from '../utils/csv.js';

function buildDraft(type, selectedArtworks, selectedExhibitions) {
  const artworkNames = selectedArtworks.map((artwork) => artwork.title).join(', ') || 'recent works';
  const mediums = [...new Set(selectedArtworks.map((artwork) => artwork.medium))].join(', ') || 'painting';
  const exhibitionNames =
    selectedExhibitions.map((exhibition) => exhibition.showTitle).join(', ') || 'recent exhibitions';

  const templates = {
    bio50: `Danielle Pagano is a visual artist whose ${mediums.toLowerCase()} practice traces atmosphere, memory, and material residue. Recent works including ${artworkNames} balance abstraction with archival sensitivity, while exhibitions such as ${exhibitionNames} extend that language into public presentation.`,
    bio150: `Danielle Pagano is a visual artist whose practice centers on painting, material memory, and the quiet structures that shape how a body moves through place. Through works such as ${artworkNames}, she builds layered surfaces that feel both atmospheric and documentarian, holding gesture, revision, and residue in the same field. Her recent exhibition history includes ${exhibitionNames}, where the work has been presented in settings that support close looking and a slower encounter with material. Across the studio archive, the throughline is consistent: abstraction used not to obscure experience, but to preserve its texture. Use this as a starting draft. Edit until it sounds like you.`,
    artwork: `${artworkNames} is a body of work grounded in ${mediums.toLowerCase()} and shaped by an interest in atmosphere, stored gesture, and the afterimage of place. Rather than illustrating a scene, the work holds fragments of memory in material form, allowing surface, scale, and edge to carry meaning.`,
    press: `This press summary introduces a visual art practice rooted in atmosphere, memory, and material structure. Recent works including ${artworkNames} are accompanied by exhibition context from ${exhibitionNames}, giving writers and curators a concise starting point for public-facing language. Use this as a starting draft. Edit until it sounds like you.`,
  };

  return templates[type];
}

export function PressKitPage() {
  const { artworks } = useArtworks();
  const [selectedArtworkIds, setSelectedArtworkIds] = useState(artworks.slice(0, 2).map((artwork) => artwork.id));
  const [selectedExhibitionIds, setSelectedExhibitionIds] = useState(exhibitions.slice(0, 1).map((item) => item.id));
  const [draft, setDraft] = useState('');

  const selectedArtworks = useMemo(
    () => artworks.filter((artwork) => selectedArtworkIds.includes(artwork.id)),
    [artworks, selectedArtworkIds],
  );

  const selectedExhibitions = useMemo(
    () => exhibitions.filter((exhibition) => selectedExhibitionIds.includes(exhibition.id)),
    [selectedExhibitionIds],
  );

  function toggleSelection(id, selectedIds, setSelectedIds) {
    setSelectedIds((current) =>
      current.includes(id) ? current.filter((value) => value !== id) : [...current, id],
    );
  }

  function handleExport() {
    downloadCsv('studio-archive-press-kit-draft.csv', [
      {
        Artworks: selectedArtworks
          .map((artwork) => `${artwork.title} (${artwork.inventoryNumber})`)
          .join('; '),
        Exhibitions: selectedExhibitions.map((exhibition) => exhibition.showTitle).join('; '),
        Draft: draft,
      },
    ]);
  }

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Press kit"
        title="Generate editable press-ready drafts from the work already in your archive."
        description="This is a mock assistant for now: it turns selected artwork and exhibition metadata into a clean starting draft you can revise in your own voice."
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
            <div className="inline-flex items-center gap-2 border border-[var(--color-ink)] bg-[var(--color-ink)] px-4 py-2.5 text-sm font-medium text-[var(--color-cream)]">
              <Sparkles size={16} />
              Mock assistant
            </div>
          </>
        }
      />

      <div className="grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
        <SectionCard className="px-0">
          <div className="grid gap-6">
            <div>
              <p className="text-[11px] uppercase tracking-[0.22em] text-[var(--color-muted)]">
                Select artworks
              </p>
              <div className="mt-4 divide-y divide-[rgba(53,42,31,0.08)] border-y border-[var(--color-line)]">
                {artworks.map((artwork) => (
                  <label key={artwork.id} className="flex items-center gap-3 py-3 text-sm text-[var(--color-ink)]">
                    <input
                      type="checkbox"
                      checked={selectedArtworkIds.includes(artwork.id)}
                      onChange={() =>
                        toggleSelection(artwork.id, selectedArtworkIds, setSelectedArtworkIds)
                      }
                    />
                    <span>{artwork.title}</span>
                  </label>
                ))}
              </div>
            </div>

            <div>
              <p className="text-[11px] uppercase tracking-[0.22em] text-[var(--color-muted)]">
                Select exhibitions
              </p>
              <div className="mt-4 divide-y divide-[rgba(53,42,31,0.08)] border-y border-[var(--color-line)]">
                {exhibitions.map((exhibition) => (
                  <label key={exhibition.id} className="flex items-center gap-3 py-3 text-sm text-[var(--color-ink)]">
                    <input
                      type="checkbox"
                      checked={selectedExhibitionIds.includes(exhibition.id)}
                      onChange={() =>
                        toggleSelection(
                          exhibition.id,
                          selectedExhibitionIds,
                          setSelectedExhibitionIds,
                        )
                      }
                    />
                    <span>{exhibition.showTitle}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap gap-2 border-t border-[var(--color-line)] pt-4">
              {[
                ['50-word bio', 'bio50'],
                ['150-word bio', 'bio150'],
                ['Artwork description', 'artwork'],
                ['Press summary', 'press'],
              ].map(([label, key]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setDraft(buildDraft(key, selectedArtworks, selectedExhibitions))}
                  className="border border-[var(--color-line)] bg-[rgba(255,252,247,0.72)] px-4 py-2 text-sm text-[var(--color-muted)] transition hover:text-[var(--color-ink)]"
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        </SectionCard>

        <SectionCard className="px-0">
          <div className="grid gap-4">
            <div className="border-b border-[var(--color-line)] pb-4">
              <p className="text-[11px] uppercase tracking-[0.22em] text-[var(--color-muted)]">
                Draft output
              </p>
              <p className="mt-2 text-sm leading-7 text-[var(--color-muted)]">
                Use this as a starting draft. Edit until it sounds like you.
              </p>
            </div>
            <textarea
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              rows={18}
              className="min-h-[420px] border border-[var(--color-line)] bg-[rgba(255,252,247,0.72)] px-4 py-4 text-sm leading-7 text-[var(--color-ink)] outline-none focus:border-[rgba(125,84,46,0.28)]"
              placeholder="Select artworks or exhibitions, then generate a draft."
            />
          </div>
        </SectionCard>
      </div>
    </div>
  );
}
