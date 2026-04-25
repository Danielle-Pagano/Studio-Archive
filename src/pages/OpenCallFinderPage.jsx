import { useMemo, useState } from 'react';
import { Compass, Search, ShieldCheck } from 'lucide-react';
import { PageHeader } from '../components/ui/PageHeader.jsx';
import { SectionCard } from '../components/ui/SectionCard.jsx';
import { OpenCallFilterPanel } from '../components/open-calls/OpenCallFilterPanel.jsx';
import { OpenCallCard } from '../components/open-calls/OpenCallCard.jsx';
import { openCalls as initialOpenCalls } from '../data/demo/openCalls.js';

const defaultFilters = {
  location: 'Detroit, MI',
  radius: '150',
  medium: 'Painting',
  opportunityType: 'Any',
  maxEntryFee: '40',
  careerLevel: 'Emerging to Mid-Career',
  keywords: 'abstract, memory, water',
  deadlineRange: '60',
};

function matchesDeadline(deadline, range) {
  if (range === 'Any') {
    return true;
  }

  const today = new Date('2026-04-24');
  const deadlineDate = new Date(deadline);
  const msPerDay = 1000 * 60 * 60 * 24;
  const diff = Math.ceil((deadlineDate - today) / msPerDay);

  return diff >= 0 && diff <= Number(range);
}

export function OpenCallFinderPage() {
  const [filters, setFilters] = useState(defaultFilters);
  const [openCalls, setOpenCalls] = useState(initialOpenCalls);

  const filteredCalls = useMemo(() => {
    return openCalls.filter((opportunity) => {
      const mediumMatch =
        !filters.medium ||
        opportunity.medium.toLowerCase().includes(filters.medium.toLowerCase());
      const typeMatch =
        filters.opportunityType === 'Any' ||
        opportunity.opportunityType === filters.opportunityType;
      const feeMatch =
        !filters.maxEntryFee || opportunity.entryFee <= Number(filters.maxEntryFee);
      const levelMatch =
        filters.careerLevel === 'Any' ||
        opportunity.careerLevel.includes(filters.careerLevel) ||
        opportunity.careerLevel === 'All Levels';
      const keywordTerms = filters.keywords
        .split(',')
        .map((term) => term.trim().toLowerCase())
        .filter(Boolean);
      const keywordHaystack = [
        opportunity.title,
        opportunity.medium,
        opportunity.notes,
        opportunity.eligibilityNotes,
      ]
        .join(' ')
        .toLowerCase();
      const keywordMatch =
        keywordTerms.length === 0 ||
        keywordTerms.some((term) => keywordHaystack.includes(term));
      const deadlineMatch = matchesDeadline(opportunity.deadline, filters.deadlineRange);

      return mediumMatch && typeMatch && feeMatch && levelMatch && keywordMatch && deadlineMatch;
    });
  }, [filters, openCalls]);

  function handleFilterChange(key, value) {
    setFilters((current) => ({ ...current, [key]: value }));
  }

  function handleStatusChange(id, status) {
    setOpenCalls((current) =>
      current.map((opportunity) =>
        opportunity.id === id ? { ...opportunity, status } : opportunity,
      ),
    );
  }

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Future feature"
        title="Open Call Finder"
        description="A discovery workspace for open calls, juried shows, grants, residencies, and other opportunities matched to the way an artist actually works: location, medium, budget, deadlines, and career stage."
        actions={
          <div className="inline-flex items-center gap-2 border border-[var(--color-ink)] bg-[var(--color-ink)] px-4 py-2.5 text-sm text-[var(--color-cream)]">
            <Search size={16} />
            Mock search
          </div>
        }
      />

      <SectionCard>
        <div className="flex flex-col gap-4 border-b border-[var(--color-line)] pb-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-[11px] uppercase tracking-[0.22em] text-[var(--color-muted)]">
              Search profile
            </p>
            <h2 className="mt-2 font-display text-3xl text-[var(--color-ink)]">
              Opportunity discovery tuned to artistic fit
            </h2>
          </div>
          <div className="border border-[var(--color-line)] bg-[rgba(255,252,247,0.72)] px-4 py-2 text-sm text-[var(--color-muted)]">
            {filteredCalls.length} relevant opportunities
          </div>
        </div>

        <div className="mt-6">
          <OpenCallFilterPanel filters={filters} onChange={handleFilterChange} />
        </div>

        <div className="mt-6 grid gap-4 lg:grid-cols-[1.3fr_1fr]">
          <div className="border-t border-[var(--color-line)] pt-4">
            <div className="flex items-center gap-2 text-[var(--color-muted)]">
              <Compass size={16} />
              <p className="text-xs uppercase tracking-[0.18em]">Future API behavior</p>
            </div>
            <p className="mt-3 text-sm leading-7 text-[var(--color-muted)]">
              Later, this page can use browser geolocation only with permission,
              allow manual location fallback, search via a web search API, save
              opportunities to the database, and convert promising results into
              show applications.
            </p>
            <p className="mt-3 text-sm leading-7 text-[var(--color-muted)]">
              Real search integration coming next.
            </p>
          </div>

          <div className="border-t border-[var(--color-line)] pt-4">
            <div className="flex items-center gap-2 text-[var(--color-muted)]">
              <ShieldCheck size={16} />
              <p className="text-xs uppercase tracking-[0.18em]">Important</p>
            </div>
            <p className="mt-3 text-sm leading-7 text-[var(--color-muted)]">
              Always confirm deadlines, fees, and eligibility on the official source.
            </p>
            <p className="mt-3 text-sm leading-7 text-[var(--color-muted)]">
              This future feature should avoid aggressive scraping, always show
              source links, and always leave final verification to the artist.
            </p>
          </div>
        </div>
      </SectionCard>

      <section className="space-y-5">
        {filteredCalls.map((opportunity) => (
          <OpenCallCard
            key={opportunity.id}
            opportunity={opportunity}
            onStatusChange={handleStatusChange}
          />
        ))}
      </section>
    </div>
  );
}
