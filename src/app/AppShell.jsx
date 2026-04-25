import { Outlet } from 'react-router-dom';
import { SidebarNav } from '../components/navigation/SidebarNav.jsx';

export function AppShell() {
  return (
    <div className="min-h-screen bg-[var(--color-canvas)] text-[var(--color-ink)]">
      <div className="mx-auto flex min-h-screen w-full max-w-[1680px]">
        <SidebarNav />
        <main className="relative flex-1 border-l border-[rgba(53,42,31,0.08)]">
          <div className="relative px-5 py-5 sm:px-8 lg:px-10 lg:py-8">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}
