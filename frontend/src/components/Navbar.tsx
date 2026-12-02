import { useEffect, useRef, useState, type MouseEvent as ReactMouseEvent } from 'react';
import { LogOut, Menu, Moon, Sun, X } from 'lucide-react';
import type { AuthUser } from '../api';
import { alunosApi } from '../services/alunosApi';

export type AppSection = 'painel' | 'turmas' | 'alunos' | 'ocorrencias' | 'medidas';
export type ThemeMode = 'light' | 'dark';

type NavbarProps = {
  user: AuthUser;
  activeSection: AppSection;
  theme: ThemeMode;
  onToggleTheme: () => void;
  onLogout: () => void;
  onNavigate: (path: string) => void;
  logoutError: string;
};

const navigationItems: Array<{ id: AppSection; label: string }> = [
  { id: 'painel', label: 'Painel' },
  { id: 'turmas', label: 'Turmas' },
  { id: 'alunos', label: 'Alunos' },
  { id: 'ocorrencias', label: 'Ocorrências' },
  { id: 'medidas', label: 'Medidas' },
];

function ThemeButton({ theme, onToggle }: { theme: ThemeMode; onToggle: () => void }) {
  const isDark = theme === 'dark';

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={isDark ? 'Activar tema claro' : 'Activar tema escuro'}
      aria-pressed={isDark}
      className="inline-flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-3 text-sm font-semibold text-slate-800 hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-blue-500 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700"
    >
      {isDark ? <Sun size={17} aria-hidden="true" /> : <Moon size={17} aria-hidden="true" />}
      <span className="hidden sm:inline">{isDark ? 'Tema claro' : 'Tema escuro'}</span>
    </button>
  );
}

export default function Navbar({
  user,
  activeSection,
  theme,
  onToggleTheme,
  onLogout,
  onNavigate,
  logoutError,
}: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [shiftLabel, setShiftLabel] = useState('A carregar turno...');
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  // O endpoint do RF04 devolve apenas as turmas do turno do coordenador.
  // Assim, a navegação não precisa de alterar o cliente HTTP base nem a autenticação.
  useEffect(() => {
    if (user.role !== 'COORDENADOR') {
      setShiftLabel('');
      return;
    }

    let active = true;
    alunosApi.classes()
      .then(({ turmas }) => {
        if (!active) return;
        const turno = turmas[0]?.turno;
        setShiftLabel(turno ?? (user.shiftId === null ? 'Não atribuído' : `ID ${user.shiftId}`));
      })
      .catch(() => {
        if (active) setShiftLabel(user.shiftId === null ? 'Não atribuído' : `ID ${user.shiftId}`);
      });

    return () => {
      active = false;
    };
  }, [user.role, user.shiftId]);

  // Escape fecha o menu móvel e devolve o foco ao botão que o abriu.
  useEffect(() => {
    if (!menuOpen) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [menuOpen]);

  function handleNavigation(event: ReactMouseEvent<HTMLAnchorElement>, targetPath: string, mobile: boolean) {
    // Preserva Ctrl/Cmd + clique, Shift + clique e abrir ligação em novo separador.
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

    event.preventDefault();
    onNavigate(targetPath);

    if (mobile) setMenuOpen(false);
    // Move focus to the content after changing the SPA view.
    document.getElementById('main-content')?.focus();
  }

  function renderLinks(mobile: boolean) {
    return navigationItems.map((item) => {
      const isActive = activeSection === item.id;
      const targetPath = `${user.homePath.replace(/\/$/, '')}/${item.id}`;

      return (
        <a
          key={item.id}
          href={targetPath}
          onClick={(event) => handleNavigation(event, targetPath, mobile)}
          aria-current={isActive ? 'page' : undefined}
          className={[
            'inline-flex min-h-11 items-center rounded-xl px-4 py-2 text-sm font-semibold transition-colors',
            'focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-blue-500',
            mobile ? 'w-full justify-start' : 'justify-center',
            isActive
              ? 'bg-blue-100 text-blue-950 dark:bg-blue-950 dark:text-blue-100'
              : 'text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800',
          ].join(' ')}
        >
          {item.label}
          {isActive && <span className="sr-only"> (página actual)</span>}
        </a>
      );
    });
  }

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 text-slate-950 shadow-sm backdrop-blur dark:border-slate-800 dark:bg-slate-900/95 dark:text-slate-100">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex min-h-[4.5rem] items-center justify-between gap-3 py-2">
          <div className="flex min-w-0 items-center gap-3">
            <span aria-hidden="true" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-700 text-sm font-black text-white">CD</span>
            <span className="min-w-0">
              <span className="block truncate text-sm font-bold sm:text-base">Caderneta Digital</span>
              <span className="hidden truncate text-xs text-slate-600 dark:text-slate-300 sm:block">Gestão escolar</span>
            </span>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <ThemeButton theme={theme} onToggle={onToggleTheme} />
            <button
              type="button"
              onClick={onLogout}
              aria-label="Terminar sessão"
              className="inline-flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-3 text-sm font-semibold text-slate-800 hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-blue-500 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700"
            >
              <LogOut size={17} aria-hidden="true" />
              <span className="hidden sm:inline">Terminar sessão</span>
            </button>
            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-label={menuOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação'}
              aria-expanded={menuOpen}
              aria-controls="mobile-primary-navigation"
              className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-xl border border-slate-300 bg-white text-slate-800 hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-blue-500 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700 md:hidden"
            >
              {menuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
            </button>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-x-3 gap-y-2 border-t border-slate-100 py-3 dark:border-slate-800" role="group" aria-label="Informação da sessão">
          <span className="max-w-full truncate text-sm font-bold text-slate-900 dark:text-slate-100">{user.name}</span>
          <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-900 dark:bg-slate-700 dark:text-slate-100">{user.roleLabel}</span>
          {user.role === 'COORDENADOR' && (
            <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-950 dark:bg-blue-950 dark:text-blue-100" role="status">
              Turno: {shiftLabel}
            </span>
          )}
          {user.role === 'DIRECCAO' && (
            <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-950 dark:bg-amber-950 dark:text-amber-100">
              Modo de leitura
            </span>
          )}
        </div>

        <nav aria-label="Navegação principal" className="hidden border-t border-slate-100 py-2 dark:border-slate-800 md:block">
          <div className="flex flex-wrap items-center gap-2">{renderLinks(false)}</div>
        </nav>

        <nav
          id="mobile-primary-navigation"
          aria-label="Navegação principal"
          hidden={!menuOpen}
          className="border-t border-slate-100 py-2 dark:border-slate-800 md:hidden"
        >
          <div className="flex flex-col gap-1">{renderLinks(true)}</div>
        </nav>

        {logoutError && <p role="alert" className="border-t border-red-200 py-2 text-sm text-red-800 dark:border-red-900 dark:text-red-200">{logoutError}</p>}
      </div>
    </header>
  );
}
