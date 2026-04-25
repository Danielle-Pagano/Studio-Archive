import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Download, Plus } from 'lucide-react';
import { PageHeader } from '../components/ui/PageHeader.jsx';
import { SectionCard } from '../components/ui/SectionCard.jsx';
import { downloadCsv } from '../utils/csv.js';
import { listContacts } from '../services/api/contacts.js';

const columns = [
  ['Name', 'minmax(180px, 1.1fr)'],
  ['Relationship Type', 'minmax(150px, 0.9fr)'],
  ['Email', 'minmax(220px, 1.3fr)'],
  ['Instagram', 'minmax(150px, 0.8fr)'],
  ['City/Location', 'minmax(150px, 0.9fr)'],
  ['Last Touchpoint', 'minmax(130px, 0.8fr)'],
  ['Follow-up Date', 'minmax(130px, 0.8fr)'],
];

const tableGrid = columns.map(([, width]) => width).join(' ');

export function ContactsPage() {
  const navigate = useNavigate();
  const [contacts, setContacts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let isActive = true;

    async function loadContacts() {
      setIsLoading(true);
      setError('');

      try {
        const response = await listContacts();
        if (!isActive) {
          return;
        }
        setContacts(response);
      } catch (loadError) {
        if (!isActive) {
          return;
        }
        setError(loadError instanceof Error ? loadError.message : 'Unable to load contacts.');
      } finally {
        if (isActive) {
          setIsLoading(false);
        }
      }
    }

    loadContacts();

    return () => {
      isActive = false;
    };
  }, []);

  const exportRows = useMemo(
    () =>
      contacts.map((contact) => ({
        Name: contact.name,
        'Relationship Type': contact.relationshipType,
        Email: contact.email,
        Instagram: contact.instagram,
        'City/Location': contact.cityLocation,
        'Last Touchpoint': contact.lastMeaningfulTouchpoint,
        'Follow-up Date': contact.followUpDate,
      })),
    [contacts],
  );

  function handleExport() {
    downloadCsv('studio-archive-contacts.csv', exportRows);
  }

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Contacts"
        title="Keep collectors, curators, and gallery relationships close to the work."
        description="A clean contact register for follow-up timing, relationship context, and who matters around each piece."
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
              to="/contacts/new"
              className="inline-flex items-center gap-2 border border-[var(--color-ink)] bg-[var(--color-ink)] px-4 py-2.5 text-sm font-medium text-white transition hover:bg-[rgba(33,26,21,0.88)] focus:outline-none focus:ring-2 focus:ring-[rgba(33,26,21,0.25)] focus:ring-offset-2"
            >
              <Plus size={16} />
              <span>+ Add contact</span>
            </Link>
          </>
        }
      />

      <SectionCard className="px-0">
        <div className="flex items-end justify-between gap-3 border-b border-[var(--color-line)] pb-4">
          <div>
            <p className="text-[11px] uppercase tracking-[0.22em] text-[var(--color-muted)]">
              Contacts and collectors
            </p>
            <h2 className="mt-2 font-display text-3xl text-[var(--color-ink)]">
              Relationship ledger
            </h2>
          </div>
          <p className="text-sm text-[var(--color-muted)]">{contacts.length} records</p>
        </div>

        <div className="mt-6 overflow-x-auto">
          {isLoading ? (
            <p className="py-8 text-sm text-[var(--color-muted)]">Loading contacts...</p>
          ) : error ? (
            <p className="py-8 text-sm text-[var(--color-danger)]">{error}</p>
          ) : (
            <div className="min-w-[1220px]">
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
                {contacts.map((contact) => (
                  <div
                    key={contact.id}
                    role="button"
                    tabIndex={0}
                    onClick={() => navigate(`/contacts/${contact.id}/edit`)}
                    onKeyDown={(event) => {
                      if (event.key === 'Enter' || event.key === ' ') {
                        event.preventDefault();
                        navigate(`/contacts/${contact.id}/edit`);
                      }
                    }}
                    className="grid cursor-pointer items-center py-4 text-sm transition hover:bg-[rgba(53,42,31,0.03)]"
                    style={{ gridTemplateColumns: tableGrid }}
                  >
                    <div className="pr-4 text-[var(--color-ink)]">{contact.name}</div>
                    <div className="pr-4 text-[var(--color-muted)]">{contact.relationshipType}</div>
                    <div className="pr-4 text-[var(--color-muted)]">{contact.email}</div>
                    <div className="pr-4 text-[var(--color-muted)]">{contact.instagram}</div>
                    <div className="pr-4 text-[var(--color-muted)]">{contact.cityLocation}</div>
                    <div className="pr-4 text-[var(--color-muted)]">
                      {contact.lastMeaningfulTouchpoint}
                    </div>
                    <div className="pr-4 text-[var(--color-muted)]">{contact.followUpDate}</div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </SectionCard>
    </div>
  );
}
