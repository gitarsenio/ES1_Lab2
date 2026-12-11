import { useCallback, useEffect, useMemo, useState } from 'react';
import { ApiError, authApi, type AuthUser, type UserRole } from './api';
import AppShell, { type AppSection } from './components/AppShell';
import { AccessDenied, AreaError, AreaLoading, PageNotFound } from './components/StatusScreens';
import { type ThemeMode } from './components/ThemeToggle';
import AlunosPage from './pages/AlunosPage';
import HistoricoAlunoPage from './pages/HistoricoAlunoPage';
import LoginPage from './pages/LoginPage';
import MedidasPage from './pages/MedidasPage';
import OcorrenciasPage from './pages/OcorrenciasPage';
import PainelPage from './pages/PainelPage';
import TurmasPage from './pages/TurmasPage';

type AreaState = 'loading' | 'allowed' | 'denied' | 'error';

const THEME_KEY = 'caderneta-digital-theme';
const appSections: AppSection[] = ['painel', 'turmas', 'alunos', 'ocorrencias', 'medidas'];

const roleByAreaPath: Partial<Record<string, UserRole>> = {
  '/painel/administrador': 'ADMIN',
  '/painel/coordenador': 'COORDENADOR',
  '/painel/direccao': 'DIRECCAO',
};

function isAppSection(value: string): value is AppSection {
  return appSections.includes(value as AppSection);
}

function initialTheme(): ThemeMode {
  try {
    return localStorage.getItem(THEME_KEY) === 'dark' ? 'dark' : 'light';
  } catch {
    return 'light';
  }
}

/** Primeiros três segmentos do caminho, por exemplo /painel/coordenador. */
function areaPath(path: string): string {
  return path.split('/').slice(0, 3).join('/');
}

export default function App() {
  const [theme, setTheme] = useState<ThemeMode>(initialTheme);
  const [user, setUser] = useState<AuthUser | null>(null);
  const [booting, setBooting] = useState(true);
  const [path, setPath] = useState(window.location.pathname);
  const [areaState, setAreaState] = useState<AreaState>('loading');
  const [areaError, setAreaError] = useState('');
  const [logoutError, setLogoutError] = useState('');
  const [retryKey, setRetryKey] = useState(0);

  const navigate = useCallback((nextPath: string) => {
    if (window.location.pathname !== nextPath) window.history.pushState({}, '', nextPath);
    setPath(nextPath);
  }, []);

  useEffect(() => {
    const onPopState = () => setPath(window.location.pathname);
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch {
      // A preferência mantém-se apenas nesta sessão do navegador.
    }
  }, [theme]);

  useEffect(() => {
    let active = true;
    authApi.me()
      .then(({ user: currentUser }) => {
        if (!active) return;
        setUser(currentUser);
        if (['/', '/login'].includes(window.location.pathname)) navigate(currentUser.homePath);
      })
      .catch((reason: unknown) => {
        if (!active) return;
        setUser(null);
        if (window.location.pathname !== '/login') navigate('/login');
        if (reason instanceof ApiError && reason.status !== 401) setAreaError(reason.message);
      })
      .finally(() => {
        if (active) setBooting(false);
      });
    return () => { active = false; };
  }, [navigate]);

  const expectedRole = useMemo(() => roleByAreaPath[areaPath(path)], [path]);

  useEffect(() => {
    if (!user || !expectedRole || user.role !== expectedRole) return;
    let active = true;
    setAreaState('loading');
    setAreaError('');
    authApi.validateArea(expectedRole)
      .then(() => { if (active) setAreaState('allowed'); })
      .catch((reason: unknown) => {
        if (!active) return;
        if (reason instanceof ApiError && reason.status === 403) {
          setAreaState('denied');
        } else if (reason instanceof ApiError && reason.status === 401) {
          setUser(null);
          navigate('/login');
        } else {
          setAreaError(reason instanceof Error ? reason.message : 'Falha inesperada ao validar permissões.');
          setAreaState('error');
        }
      });
    return () => { active = false; };
  }, [user, expectedRole, retryKey, navigate]);

  const toggleTheme = () => setTheme((current) => (current === 'dark' ? 'light' : 'dark'));

  function onAuthenticated(nextUser: AuthUser) {
    setUser(nextUser);
    setAreaState('loading');
    navigate(nextUser.homePath);
  }

  async function onLogout() {
    setLogoutError('');
    try {
      await authApi.logout();
      setUser(null);
      setAreaState('loading');
      navigate('/login');
    } catch (reason) {
      setLogoutError(reason instanceof Error ? reason.message : 'Não foi possível terminar a sessão.');
    }
  }

  if (booting) return <AreaLoading />;
  if (!user) return <LoginPage onAuthenticated={onAuthenticated} theme={theme} onToggleTheme={toggleTheme} />;
  if (!expectedRole) return <PageNotFound onGoHome={() => navigate(user.homePath)} />;
  if (user.role !== expectedRole) return <AccessDenied user={user} onGoHome={() => navigate(user.homePath)} />;
  if (areaState === 'loading') return <AreaLoading />;
  if (areaState === 'denied') return <AccessDenied user={user} onGoHome={() => navigate(user.homePath)} />;
  if (areaState === 'error') return <AreaError message={areaError} onRetry={() => setRetryKey((value) => value + 1)} />;

  const home = user.homePath.replace(/\/$/, '');
  const relativePath = path.replace(/\/+$/, '').slice(home.length).replace(/^\//, '');
  const historyMatch = /^alunos\/(\d+)\/historico$/.exec(relativePath);
  const historyAlunoId = historyMatch ? Number(historyMatch[1]) : null;
  const activeSection: AppSection | null = historyAlunoId !== null
    ? 'alunos'
    : relativePath === '' ? 'painel' : isAppSection(relativePath) ? relativePath : null;

  if (!activeSection) return <PageNotFound onGoHome={() => navigate(user.homePath)} />;

  const sectionPath = (section: AppSection) => (section === 'painel' ? home : `${home}/${section}`);
  const openHistory = (studentId: number) => navigate(`${sectionPath('alunos')}/${studentId}/historico`);

  let content;
  if (historyAlunoId !== null) {
    content = <HistoricoAlunoPage alunoId={historyAlunoId} onBack={() => navigate(sectionPath('alunos'))} />;
  } else if (activeSection === 'painel') {
    content = <PainelPage user={user} onNavigate={(section) => navigate(sectionPath(section))} />;
  } else if (activeSection === 'turmas') {
    content = <TurmasPage user={user} />;
  } else if (activeSection === 'alunos') {
    content = <AlunosPage user={user} onOpenHistory={openHistory} />;
  } else if (activeSection === 'ocorrencias') {
    content = <OcorrenciasPage user={user} />;
  } else {
    content = <MedidasPage user={user} onOpenHistory={openHistory} />;
  }

  return (
    <AppShell
      user={user}
      activeSection={activeSection}
      sectionPath={sectionPath}
      theme={theme}
      onToggleTheme={toggleTheme}
      onNavigate={navigate}
      onLogout={() => void onLogout()}
      logoutError={logoutError}
    >
      {content}
    </AppShell>
  );
}
