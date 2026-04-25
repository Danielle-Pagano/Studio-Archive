import { Link } from 'react-router-dom';
import { Download, Plus } from 'lucide-react';
import { PageHeader } from '../components/ui/PageHeader.jsx';
import { SectionCard } from '../components/ui/SectionCard.jsx';
import { usePersistentState } from '../hooks/usePersistentState.js';
import { reminders as reminderSeed } from '../data/demo/reminders.js';
import { downloadCsv } from '../utils/csv.js';

function groupReminders(reminders) {
  return {
    upcoming: reminders.filter((item) => item.status === 'Not Started' || item.status === 'In Progress'),
    overdue: reminders.filter((item) => item.status === 'Overdue'),
    completed: reminders.filter((item) => item.status === 'Done'),
  };
}

function ReminderGroup({ title, items }) {
  return (
    <SectionCard className="px-0">
      <div className="border-b border-[var(--color-line)] pb-4">
        <p className="text-[11px] uppercase tracking-[0.22em] text-[var(--color-muted)]">
          {title}
        </p>
        <p className="mt-2 font-display text-3xl text-[var(--color-ink)]">{items.length}</p>
      </div>
      <div className="mt-4 divide-y divide-[rgba(53,42,31,0.08)]">
        {items.map((item) => (
          <div key={item.id} className="grid gap-2 py-4 md:grid-cols-[1.4fr_0.9fr_0.8fr_1fr_0.8fr] md:items-center">
            <div className="text-[var(--color-ink)]">{item.title}</div>
            <div className="text-sm text-[var(--color-muted)]">{item.type}</div>
            <div className="text-sm text-[var(--color-muted)]">{item.dueDate}</div>
            <div className="text-sm text-[var(--color-muted)]">{item.relatedItem}</div>
            <div className="text-sm text-[var(--color-muted)]">{item.status}</div>
          </div>
        ))}
      </div>
    </SectionCard>
  );
}

export function RemindersPage() {
  const [reminders] = usePersistentState('studio-archive-reminders-v1', reminderSeed);
  const grouped = groupReminders(reminders);

  function handleExport() {
    downloadCsv(
      'studio-archive-reminders.csv',
      reminders.map((reminder) => ({
        Title: reminder.title,
        Type: reminder.type,
        'Due Date': reminder.dueDate,
        'Related Artwork/Show/Contact': reminder.relatedItem,
        Status: reminder.status,
      })),
    );
  }

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Reminders"
        title="Keep follow-ups, deadlines, and logistics visible before they slip."
        description="A studio reminder ledger grouped by urgency so admin work stays timed to the real rhythm of the practice."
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
              to="/reminders/new"
              className="inline-flex items-center gap-2 border border-[var(--color-ink)] bg-[var(--color-ink)] px-4 py-2.5 text-sm font-medium text-white transition hover:bg-[rgba(33,26,21,0.88)] focus:outline-none focus:ring-2 focus:ring-[rgba(33,26,21,0.25)] focus:ring-offset-2"
            >
              <Plus size={16} />
              <span>+ Add reminder</span>
            </Link>
          </>
        }
      />

      <div className="grid gap-6 xl:grid-cols-3">
        <ReminderGroup title="Upcoming" items={grouped.upcoming} />
        <ReminderGroup title="Overdue" items={grouped.overdue} />
        <ReminderGroup title="Completed" items={grouped.completed} />
      </div>
    </div>
  );
}
