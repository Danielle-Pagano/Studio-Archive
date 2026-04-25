import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Save } from 'lucide-react';
import { PageHeader } from '../components/ui/PageHeader.jsx';
import { SectionCard } from '../components/ui/SectionCard.jsx';
import { usePersistentState } from '../hooks/usePersistentState.js';
import { emailSubscribers as emailSeed } from '../data/demo/emailSubscribers.js';

const emptyForm = {
  name: '',
  email: '',
  source: 'Manual',
  tags: '',
  cityLocation: '',
  subscribedStatus: 'Subscribed',
  dateAdded: '',
  lastEmailSent: '',
  notes: '',
};

export function EmailSubscriberFormPage() {
  const navigate = useNavigate();
  const [, setSubscribers] = usePersistentState('studio-archive-email-list-v1', emailSeed);
  const [form, setForm] = usePersistentState('studio-archive-email-draft-v1', emptyForm);

  function updateField(key, value) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    const newSubscriber = { ...form, id: crypto.randomUUID() };
    setSubscribers((current) => [newSubscriber, ...current]);
    setForm(emptyForm);
    navigate('/email-list');
  }

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Add subscriber"
        title="Create a new email list record"
        description="Keep newsletter subscribers, event signups, and collector update contacts in one reliable place."
        actions={
          <>
            <Link
              to="/email-list"
              className="inline-flex items-center gap-2 border border-[var(--color-line)] bg-[rgba(255,252,247,0.72)] px-4 py-2.5 text-sm text-[var(--color-muted)] transition hover:text-[var(--color-ink)]"
            >
              <ArrowLeft size={16} />
              Cancel
            </Link>
            <button
              type="submit"
              form="email-subscriber-form"
              className="inline-flex items-center gap-2 border border-[var(--color-ink)] bg-[var(--color-ink)] px-4 py-2.5 text-sm font-medium text-[var(--color-cream)] transition hover:opacity-90"
            >
              <Save size={16} />
              Save subscriber
            </button>
          </>
        }
      />

      <form id="email-subscriber-form" onSubmit={handleSubmit}>
        <SectionCard className="px-0">
          <div className="grid gap-5 md:grid-cols-2">
            {[
              ['Name', 'name', 'text'],
              ['Email', 'email', 'email'],
              ['Tags', 'tags', 'text'],
              ['City/Location', 'cityLocation', 'text'],
              ['Date Added', 'dateAdded', 'date'],
              ['Last Email Sent', 'lastEmailSent', 'date'],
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
                Source
              </span>
              <select
                value={form.source}
                onChange={(event) => updateField('source', event.target.value)}
                className="border border-[var(--color-line)] bg-[rgba(255,252,247,0.72)] px-4 py-3 text-sm text-[var(--color-ink)] outline-none focus:border-[rgba(125,84,46,0.28)]"
              >
                {['Website', 'Event', 'Collector', 'Workshop', 'Instagram', 'Manual', 'Other'].map((source) => (
                  <option key={source} value={source}>
                    {source}
                  </option>
                ))}
              </select>
            </label>

            <label className="grid gap-2">
              <span className="text-[11px] uppercase tracking-[0.18em] text-[var(--color-muted)]">
                Subscribed Status
              </span>
              <select
                value={form.subscribedStatus}
                onChange={(event) => updateField('subscribedStatus', event.target.value)}
                className="border border-[var(--color-line)] bg-[rgba(255,252,247,0.72)] px-4 py-3 text-sm text-[var(--color-ink)] outline-none focus:border-[rgba(125,84,46,0.28)]"
              >
                {['Subscribed', 'Unsubscribed'].map((status) => (
                  <option key={status} value={status}>
                    {status}
                  </option>
                ))}
              </select>
            </label>

            <label className="grid gap-2 md:col-span-2">
              <span className="text-[11px] uppercase tracking-[0.18em] text-[var(--color-muted)]">
                Notes
              </span>
              <textarea
                rows={4}
                value={form.notes}
                onChange={(event) => updateField('notes', event.target.value)}
                className="border border-[var(--color-line)] bg-[rgba(255,252,247,0.72)] px-4 py-3 text-sm leading-7 text-[var(--color-ink)] outline-none focus:border-[rgba(125,84,46,0.28)]"
              />
            </label>
          </div>
        </SectionCard>
      </form>
    </div>
  );
}
