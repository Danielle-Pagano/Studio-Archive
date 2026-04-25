import { Link } from 'react-router-dom';
import { Plus, SlidersHorizontal } from 'lucide-react';
import { PageHeader } from '../components/ui/PageHeader.jsx';
import { StatCard } from '../components/dashboard/StatCard.jsx';
import { DeadlineList } from '../components/dashboard/DeadlineList.jsx';
import { RecentArtworkList } from '../components/dashboard/RecentArtworkList.jsx';
import { SectionCard } from '../components/ui/SectionCard.jsx';
import { useArtworks } from '../context/ArtworksContext.jsx';
import { upcomingDeadlines } from '../data/demo/dashboard.js';

export function DashboardPage() {
  const { artworks } = useArtworks();

  const stats = [
    {
      label: 'Total Artworks',
      value: artworks.length,
      note: 'A complete studio-facing view of finished, active, and archived works.',
    },
    {
      label: 'Available Works',
      value: artworks.filter((item) => item.status === 'Available').length,
      note: 'Pieces ready to place in a showroom, proposal, or collector conversation.',
    },
    {
      label: 'Sold Works',
      value: artworks.filter((item) => item.status === 'Sold').length,
      note: 'Recent placements tracked for follow-up, provenance, and future storytelling.',
    },
    {
      label: 'Currently Exhibiting',
      value: artworks.filter((item) => item.status === 'Exhibiting').length,
      note: 'Works out in the world with location context visible at a glance.',
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Studio overview"
        title="A calm command center for the business side of making work."
        description="Track the pieces in motion, the opportunities ahead, and the artworks that are ready to be shown, placed, or followed up on."
        actions={
          <>
            <button className="inline-flex items-center gap-2 border border-[var(--color-line)] bg-[rgba(255,252,247,0.72)] px-4 py-2.5 text-sm text-[var(--color-muted)] transition hover:text-[var(--color-ink)]">
              <SlidersHorizontal size={16} />
              Refine view
            </button>
            <Link
              to="/artworks/new"
              className="inline-flex items-center gap-2 border border-[var(--color-ink)] bg-[var(--color-ink)] px-4 py-2.5 text-sm text-[var(--color-cream)] transition hover:opacity-90"
            >
              <Plus size={16} />
              Add artwork
            </Link>
          </>
        }
      />

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => (
          <StatCard key={stat.label} {...stat} />
        ))}
      </section>

      <section className="grid gap-6 xl:grid-cols-[1.35fr_0.95fr]">
        <DeadlineList items={upcomingDeadlines} />
        <RecentArtworkList artworks={artworks.slice(0, 4)} />
      </section>

      <SectionCard className="px-0">
        <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <p className="text-[11px] uppercase tracking-[0.22em] text-[var(--color-muted)]">
              This week
            </p>
            <h2 className="mt-3 max-w-xl font-display text-4xl leading-[0.98] text-[var(--color-ink)]">
              Keep the studio legible enough that opportunities feel easier to say yes to.
            </h2>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-[var(--color-muted)]">
              Studio Archive is designed to feel less like admin overhead and more
              like a presentation layer for your practice. The first version centers
              on visibility: what exists, what is available, and what needs action next.
            </p>
          </div>
          <div className="border-l border-[var(--color-line)] pl-6">
            <div className="grid gap-3 sm:grid-cols-2">
              {[
                ['Upcoming deadlines', '3'],
                ['Collector follow-ups', '2'],
                ['Works in storage', '1'],
                ['Freshly documented', '4'],
              ].map(([label, value]) => (
                <div
                  key={label}
                  className="border-b border-[var(--color-line)] pb-4"
                >
                  <p className="text-[11px] uppercase tracking-[0.18em] text-[var(--color-muted)]">
                    {label}
                  </p>
                  <p className="mt-2 font-display text-4xl text-[var(--color-ink)]">
                    {value}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </SectionCard>
    </div>
  );
}
