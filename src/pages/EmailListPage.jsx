import { Link } from 'react-router-dom';
import { Download, Plus } from 'lucide-react';
import { PageHeader } from '../components/ui/PageHeader.jsx';
import { SectionCard } from '../components/ui/SectionCard.jsx';
import { usePersistentState } from '../hooks/usePersistentState.js';
import { emailSubscribers as emailSeed } from '../data/demo/emailSubscribers.js';
import { downloadCsv } from '../utils/csv.js';

const columns = [
  ['Name', 'minmax(160px, 1fr)'],
  ['Email', 'minmax(220px, 1.4fr)'],
  ['Source', 'minmax(120px, 0.8fr)'],
  ['Tags', 'minmax(180px, 1fr)'],
  ['City/Location', 'minmax(150px, 0.9fr)'],
  ['Subscribed Status', 'minmax(140px, 0.8fr)'],
  ['Date Added', 'minmax(120px, 0.8fr)'],
  ['Last Email Sent', 'minmax(130px, 0.8fr)'],
  ['Notes', 'minmax(180px, 1fr)'],
];

const tableGrid = columns.map(([, width]) => width).join(' ');

export function EmailListPage() {
  const [subscribers] = usePersistentState('studio-archive-email-list-v1', emailSeed);

  function handleExport() {
    downloadCsv(
      'studio-archive-email-list.csv',
      subscribers.map((subscriber) => ({
        Name: subscriber.name,
        Email: subscriber.email,
        Source: subscriber.source,
        Tags: subscriber.tags,
        'City/Location': subscriber.cityLocation,
        'Subscribed Status': subscriber.subscribedStatus,
        'Date Added': subscriber.dateAdded,
        'Last Email Sent': subscriber.lastEmailSent,
        Notes: subscriber.notes,
      })),
    );
  }

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Email list"
        title="Keep newsletter subscribers and studio update contacts in a clean mailing ledger."
        description="A simple archival list for subscribers, their source, and the context that makes future communication more thoughtful."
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
              to="/email-list/new"
              className="inline-flex items-center gap-2 border border-[var(--color-ink)] bg-[var(--color-ink)] px-4 py-2.5 text-sm font-medium text-[var(--color-cream)] transition hover:opacity-90"
            >
              <Plus size={16} />
              + Add subscriber
            </Link>
          </>
        }
      />

      <SectionCard className="px-0">
        <div className="flex items-end justify-between gap-3 border-b border-[var(--color-line)] pb-4">
          <div>
            <p className="text-[11px] uppercase tracking-[0.22em] text-[var(--color-muted)]">
              Subscribers
            </p>
            <h2 className="mt-2 font-display text-3xl text-[var(--color-ink)]">
              Studio email list
            </h2>
          </div>
          <p className="text-sm text-[var(--color-muted)]">{subscribers.length} records</p>
        </div>

        <div className="mt-6 overflow-x-auto">
          <div className="min-w-[1520px]">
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
              {subscribers.map((subscriber) => (
                <div
                  key={subscriber.id}
                  className="grid items-center py-4 text-sm"
                  style={{ gridTemplateColumns: tableGrid }}
                >
                  <div className="pr-4 text-[var(--color-ink)]">{subscriber.name}</div>
                  <div className="pr-4 text-[var(--color-muted)]">{subscriber.email}</div>
                  <div className="pr-4 text-[var(--color-muted)]">{subscriber.source}</div>
                  <div className="pr-4 text-[var(--color-muted)]">{subscriber.tags}</div>
                  <div className="pr-4 text-[var(--color-muted)]">{subscriber.cityLocation}</div>
                  <div className="pr-4 text-[var(--color-muted)]">{subscriber.subscribedStatus}</div>
                  <div className="pr-4 text-[var(--color-muted)]">{subscriber.dateAdded}</div>
                  <div className="pr-4 text-[var(--color-muted)]">{subscriber.lastEmailSent}</div>
                  <div className="pr-4 text-[var(--color-muted)]">{subscriber.notes}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </SectionCard>
    </div>
  );
}
