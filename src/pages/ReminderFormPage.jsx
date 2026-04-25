import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Save } from 'lucide-react';
import { PageHeader } from '../components/ui/PageHeader.jsx';
import { SectionCard } from '../components/ui/SectionCard.jsx';
import { usePersistentState } from '../hooks/usePersistentState.js';
import { reminders as reminderSeed } from '../data/demo/reminders.js';

const emptyForm = {
  title: '',
  type: 'Application Deadline',
  dueDate: '',
  relatedItem: '',
  status: 'Not Started',
};

export function ReminderFormPage() {
  const navigate = useNavigate();
  const [, setReminders] = usePersistentState('studio-archive-reminders-v1', reminderSeed);
  const [form, setForm] = usePersistentState('studio-archive-reminder-draft-v1', emptyForm);

  function updateField(key, value) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    const newReminder = { ...form, id: crypto.randomUUID() };
    setReminders((current) => [newReminder, ...current]);
    setForm(emptyForm);
    navigate('/reminders');
  }

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Add reminder"
        title="Create a new reminder"
        description="Capture a deadline, follow-up, or logistics task before it falls out of the studio rhythm."
        actions={
          <>
            <Link
              to="/reminders"
              className="inline-flex items-center gap-2 border border-[var(--color-line)] bg-[rgba(255,252,247,0.72)] px-4 py-2.5 text-sm text-[var(--color-muted)] transition hover:text-[var(--color-ink)]"
            >
              <ArrowLeft size={16} />
              Cancel
            </Link>
            <button
              type="submit"
              form="reminder-form"
              className="inline-flex items-center gap-2 border border-[var(--color-ink)] bg-[var(--color-ink)] px-4 py-2.5 text-sm font-medium text-[var(--color-cream)] transition hover:opacity-90"
            >
              <Save size={16} />
              Save reminder
            </button>
          </>
        }
      />

      <form id="reminder-form" onSubmit={handleSubmit}>
        <SectionCard className="px-0">
          <div className="grid gap-5 md:grid-cols-2">
            {[
              ['Title', 'title', 'text'],
              ['Due Date', 'dueDate', 'date'],
              ['Related Artwork/Show/Contact', 'relatedItem', 'text'],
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
                Type
              </span>
              <select
                value={form.type}
                onChange={(event) => updateField('type', event.target.value)}
                className="border border-[var(--color-line)] bg-[rgba(255,252,247,0.72)] px-4 py-3 text-sm text-[var(--color-ink)] outline-none focus:border-[rgba(125,84,46,0.28)]"
              >
                {['Application Deadline', 'Artwork Drop-off', 'Artwork Pickup', 'Opening Reception', 'Collector Follow-up', 'Gallery Follow-up', 'Payment Reminder', 'Shipping Reminder', 'Website Update'].map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </label>

            <label className="grid gap-2">
              <span className="text-[11px] uppercase tracking-[0.18em] text-[var(--color-muted)]">
                Status
              </span>
              <select
                value={form.status}
                onChange={(event) => updateField('status', event.target.value)}
                className="border border-[var(--color-line)] bg-[rgba(255,252,247,0.72)] px-4 py-3 text-sm text-[var(--color-ink)] outline-none focus:border-[rgba(125,84,46,0.28)]"
              >
                {['Not Started', 'In Progress', 'Done', 'Overdue'].map((status) => (
                  <option key={status} value={status}>
                    {status}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </SectionCard>
      </form>
    </div>
  );
}
