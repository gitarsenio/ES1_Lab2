import { useEffect, useRef, useState, type MouseEvent as ReactMouseEvent, type ReactNode } from 'react';
import { AlertTriangle, ListChecks, LayoutDashboard, LogOut, Menu, School, Users, X, type LucideIcon } from 'lucide-react';
import type { AuthUser } from '../api';
import ThemeToggle, { type ThemeMode } from './ThemeToggle';

export type AppSection = 'painel' | 'turmas' | 'alunos' | 'ocorrencias' | 'medidas';

const navigationItems: Array<{ id: AppSection; label: string; icon: LucideIcon }> = [
  { id: 'painel', label: 'Painel', icon: LayoutDashboard },
  { id: 'turmas', label: 'Turmas', icon: School },
  { id: 'alunos', label: 'Alunos', icon: Users },
  { id: 'ocorrencias', label: 'Ocorrências', icon: AlertTriangle },
  { id: 'medidas', label: 'Medidas', icon: ListChecks },
];

type AppShellProps = {
  user: AuthUser;
  activeSection: AppSection;
  sectionPath: (section: AppSection) => string;
  theme: ThemeMode;
  onToggleTheme: () => void;
  onNavigate: (path: string) => void;
  onLogout: () => void;
  logoutError: string;
  children: ReactNode;
};

function Brand() {
  return (
    <div className="flex min-w-0 items-center gap-3">
      <span aria-hidden="true" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-purple-800 text-sm font-black tracking-tight text-white">CD</span>
      <span className="min-w-0">
        <span className="block truncate text-sm font-bold">Caderneta Digital</span>
        <span className="block truncate text-xs text-slate-500 dark:text-slate-400">Gestão escolar</span>
      </span>
    </div>
  );
}

export default function AppShell({
  user, activeSection, sectionPath, theme, onToggleTheme, onNavigate, onLogout, logoutError, children,
}: AppShellProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const drawer = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!drawerOpen) return;
    drawer.current?.querySelector<HTMLElement>('a')?.focus();
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setDrawerOpen(false);
        menuButton.current?.focus();
      }
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [drawerOpen]);

  function go(event: ReactMouseEvent<HTMLAnchorElement>, section: AppSection) {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    onNavigate(sectionPath(section));
    setDrawerOpen(false);
    document.getElementById('main-content')?.focus();
  }

  const roleNote = user.role === 'COORDENADOR'
    ? `Turno ${user.shiftName ?? 'não atribuído'}`
    : user.role === 'DIRECCAO' ? 'Modo de consulta' : 'Todos os turnos';

  function renderNavigation() {
    return (
      <nav aria-label="Navegação principal" className="flex flex-col gap-1">
        {navigationItems.map(({ id, label, icon: Icon }) => {
          const isActive = activeSection === id;
          return (
            <a
              key={id}
              href={sectionPath(id)}
              onClick={(event) => go(event, id)}
              aria-current={isActive ? 'page' : undefined}
              className={[
                'flex min-h-11 items-center gap-3 rounded-xl px-3 text-sm font-semibold transition-colors',
                'focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-purple-300',
                isActive
                  ? 'bg-purple-100 text-purple-950 dark:bg-purple-950 dark:text-purple-100'
                  : 'text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800',
              ].join(' ')}
            >
              <Icon size={18} aria-hidden="true" />
              {label}
            </a>
          );
        })}
      </nav>
    );
  }

  function renderAccount() {
    return (
      <div className="space-y-3 border-t border-slate-200 pt-4 dark:border-slate-800">
        <div className="min-w-0 px-1">
          <p className="truncate text-sm font-bold">{user.name}</p>
          <p className="truncate text-xs text-slate-600 dark:text-slate-400">{user.roleLabel} · {roleNote}</p>
        </div>
        <div className="flex flex-col gap-1">
          <ThemeToggle theme={theme} onToggle={onToggleTheme} fullWidth />
          <button
            type="button"
            onClick={onLogout}
            className="inline-flex min-h-11 w-full items-center justify-start gap-2 whitespace-nowrap rounded-xl px-3 text-sm font-semibold text-slate-700 hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-purple-300 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            <LogOut size={18} aria-hidden="true" />
            Terminar sessão
          </button>
        </div>
        {logoutError && <p role="alert" className="text-sm text-red-800 dark:text-red-200">{logoutError}</p>}
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100 dark:bg-slate-950">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-xl focus:bg-white focus:px-4 focus:py-3 focus:text-slate-950 focus:shadow-lg focus:outline-none focus:ring-4 focus:ring-purple-500"
      >
        Saltar para o conteúdo principal
      </a>

      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 flex-col justify-between border-r border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900 lg:flex">
        <div className="space-y-8">
          <Brand />
          {renderNavigation()}
        </div>
        {renderAccount()}
      </aside>

      <header className="sticky top-0 z-30 flex items-center justify-between gap-3 border-b border-slate-200 bg-white px-4 py-3 dark:border-slate-800 dark:bg-slate-900 lg:hidden">
        <Brand />
        <button
          ref={menuButton}
          type="button"
          onClick={() => setDrawerOpen((open) => !open)}
          aria-label={drawerOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação'}
          aria-expanded={drawerOpen}
          aria-controls="mobile-navigation"
          className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-xl border border-slate-300 bg-white text-slate-800 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-purple-300 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100"
        >
          {drawerOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
        </button>
      </header>

      {drawerOpen && (
        <>
          <div className="fixed inset-0 z-40 bg-slate-950/50 lg:hidden" onClick={() => setDrawerOpen(false)} aria-hidden="true" />
          <aside
            id="mobile-navigation"
            ref={drawer}
            className="fixed inset-y-0 left-0 z-50 flex w-72 max-w-[85vw] flex-col justify-between bg-white p-5 shadow-2xl dark:bg-slate-900 lg:hidden"
          >
            <div className="space-y-8">
              <Brand />
              {renderNavigation()}
            </div>
            {renderAccount()}
          </aside>
        </>
      )}

      <div id="main-content" tabIndex={-1} className="outline-none lg:pl-64">
        {children}
      </div>
    </div>
  );
}
