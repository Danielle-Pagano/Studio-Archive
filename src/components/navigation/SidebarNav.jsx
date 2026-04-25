import { NavLink } from 'react-router-dom';
import {
  Archive,
  ArrowUpRight,
  Bell,
  BriefcaseBusiness,
  Mail,
  Frame,
  LayoutDashboard,
  SearchCheck,
  Sparkles,
  Users,
} from 'lucide-react';

const primaryItems = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/artworks', label: 'Artwork Inventory', icon: Frame },
  { to: '/open-calls', label: 'Open Call Finder', icon: SearchCheck },
];

const secondaryItems = [
  { to: '/shows', label: 'Shows', icon: BriefcaseBusiness },
  { to: '/contacts', label: 'Contacts', icon: Users },
  { to: '/reminders', label: 'Reminders', icon: Bell },
  { to: '/email-list', label: 'Email List', icon: Mail },
  { to: '/press-kit', label: 'Press Kit', icon: Sparkles },
];

export function SidebarNav() {
  return (
    <aside className="hidden w-[300px] shrink-0 bg-[rgba(243,238,230,0.76)] lg:flex lg:flex-col">
      <div className="flex items-center gap-3 border-b border-[var(--color-line-strong)] px-7 py-7">
        <div className="flex h-11 w-11 items-center justify-center border border-[var(--color-line)] bg-[var(--color-surface-alt)] text-[var(--color-accent-strong)]">
          <Archive size={22} />
        </div>
        <div>
          <p className="font-display text-[1.45rem] leading-none tracking-[0.01em] text-[var(--color-ink)]">
            Studio Archive
          </p>
          <p className="mt-1 text-[12px] uppercase tracking-[0.18em] text-[var(--color-muted)]">
            Artist practice system
          </p>
        </div>
      </div>

      <div className="flex-1 px-5 py-6">
        <div className="border-b border-[var(--color-line)] pb-6">
          <p className="text-[11px] uppercase tracking-[0.22em] text-[var(--color-muted)]">
            Workspace
          </p>
          <nav className="mt-4 space-y-1">
            {primaryItems.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    `flex items-center gap-3 border-l px-4 py-3 text-sm transition ${
                      isActive
                        ? 'border-[var(--color-accent-strong)] bg-[rgba(255,251,245,0.55)] text-[var(--color-ink)]'
                        : 'border-transparent text-[var(--color-muted)] hover:border-[rgba(53,42,31,0.14)] hover:text-[var(--color-ink)]'
                    }`
                  }
                >
                  <Icon size={18} />
                  <span>{item.label}</span>
                </NavLink>
              );
            })}
          </nav>
        </div>

        <div className="mt-6 border-b border-[var(--color-line)] pb-6">
          <p className="text-[11px] uppercase tracking-[0.22em] text-[var(--color-muted)]">
            Practice
          </p>
          <div className="mt-4 space-y-1">
            {secondaryItems.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.label}
                  to={item.to}
                  className={({ isActive }) =>
                    `flex items-center justify-between border-l px-4 py-3 text-sm transition ${
                      isActive
                        ? 'border-[var(--color-accent-strong)] bg-[rgba(255,251,245,0.55)] text-[var(--color-ink)]'
                        : 'border-transparent text-[var(--color-muted)] hover:border-[rgba(53,42,31,0.14)] hover:text-[var(--color-ink)]'
                    }`
                  }
                >
                  <div className="flex items-center gap-3">
                    <Icon size={17} />
                    <span>{item.label}</span>
                  </div>
                </NavLink>
              );
            })}
          </div>
        </div>
      </div>

      <div className="mt-auto border-t border-[var(--color-line-strong)] px-5 py-5">
        <div className="border border-[var(--color-line)] bg-[rgba(33,26,21,0.03)] px-5 py-5 text-[var(--color-ink)]">
          <p className="font-display text-[1.75rem] leading-tight">
            Keep the work visible, organized, and ready to present.
          </p>
          <button className="mt-5 inline-flex items-center gap-2 border border-[var(--color-line)] px-4 py-2 text-sm text-[var(--color-muted)] transition hover:text-[var(--color-ink)]">
            Challenge Build
            <ArrowUpRight size={16} />
          </button>
        </div>
      </div>
    </aside>
  );
}
