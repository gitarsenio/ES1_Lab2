<<<<<<< HEAD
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

=======
import { AlertCircle, ArrowRight, Moon, ShieldCheck, Sun } from 'lucide-react';
import { useCallback, useEffect, useMemo, useState, type FormEvent } from 'react';
import { ApiError, authApi, type AuthUser, type UserRole } from './api';
import Navbar, { type AppSection, type ThemeMode } from './components/Navbar';
import AlunosPage from './pages/AlunosPage';
import HistoricoAlunoPage from './pages/HistoricoAlunoPage';
import MedidasPage from './pages/MedidasPage';

type AreaState = 'loading' | 'allowed' | 'denied' | 'error';

const appSections: AppSection[] = ['painel', 'turmas', 'alunos', 'ocorrencias', 'medidas'];

function isAppSection(value: string): value is AppSection {
  return appSections.includes(value as AppSection);
}

>>>>>>> 0b2bf00e3f4975365a76228b594eab58065b08c9
const roleByAreaPath: Partial<Record<string, UserRole>> = {
  '/painel/administrador': 'ADMIN',
  '/painel/coordenador': 'COORDENADOR',
  '/painel/direccao': 'DIRECCAO',
};

<<<<<<< HEAD
function isAppSection(value: string): value is AppSection {
  return appSections.includes(value as AppSection);
}

function initialTheme(): ThemeMode {
  try {
    return localStorage.getItem(THEME_KEY) === 'dark' ? 'dark' : 'light';
=======
function initialTheme(): ThemeMode {
  try {
    return localStorage.getItem('caderneta-digital-theme') === 'dark' ? 'dark' : 'light';
>>>>>>> 0b2bf00e3f4975365a76228b594eab58065b08c9
  } catch {
    return 'light';
  }
}

<<<<<<< HEAD
/** Primeiros três segmentos do caminho, por exemplo /painel/coordenador. */
=======
function alunoPath(homePath: string): string {
  return `${homePath.replace(/\/$/, '')}/alunos`;
}

>>>>>>> 0b2bf00e3f4975365a76228b594eab58065b08c9
function areaPath(path: string): string {
  return path.split('/').slice(0, 3).join('/');
}

<<<<<<< HEAD
=======
function Brand() {
  return (
    <div className="flex min-w-0 items-center gap-3">
      <span aria-hidden="true" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-700 text-sm font-black text-white">CD</span>
      <span className="min-w-0">
        <span className="block truncate text-sm font-bold sm:text-base">Caderneta Digital</span>
        <span className="block truncate text-xs text-slate-600 dark:text-slate-300">Gestão escolar · Caderneta Digital</span>
      </span>
    </div>
  );
}

function ThemeButton({ theme, onToggle }: { theme: ThemeMode; onToggle: () => void }) {
  const dark = theme === 'dark';
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={dark ? 'Activar tema claro' : 'Activar tema escuro'}
      aria-pressed={dark}
      className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-3 text-sm font-semibold text-slate-800 hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-blue-300 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700"
    >
      {dark ? <Sun size={17} aria-hidden="true" /> : <Moon size={17} aria-hidden="true" />}
      <span className="hidden sm:inline">{dark ? 'Tema claro' : 'Tema escuro'}</span>
    </button>
  );
}

function LoginPage({ onAuthenticated, theme, onToggleTheme }: {
  onAuthenticated: (user: AuthUser) => void;
  theme: ThemeMode;
  onToggleTheme: () => void;
}) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError('');
    setLoading(true);
    try {
      const result = await authApi.login(email, password);
      onAuthenticated(result.user);
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : 'Não foi possível iniciar sessão.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-slate-100 text-slate-950 dark:bg-slate-950 dark:text-slate-100">
      <header className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-5 sm:px-6 lg:px-8">
        <Brand />
        <ThemeButton theme={theme} onToggle={onToggleTheme} />
      </header>
      <div className="mx-auto grid min-h-[calc(100vh-88px)] max-w-7xl items-center gap-10 px-4 pb-10 sm:px-6 lg:grid-cols-2 lg:px-8">
        <section className="hidden rounded-3xl bg-slate-900 p-10 text-white shadow-xl lg:block">
          <div className="mb-8 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-600"><ShieldCheck size={28} aria-hidden="true" /></div>
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-blue-200">ISPTEC · Engenharia de Software I</p>
          <h1 className="mt-3 text-4xl font-bold leading-tight">Gestão escolar num único espaço.</h1>
          <p className="mt-5 max-w-lg text-base leading-7 text-slate-300">Consulte e mantenha os registos dos alunos, ocorrências e medidas aplicadas, de acordo com o perfil e as permissões atribuídas.</p>
          <div className="mt-9 rounded-2xl border border-white/15 bg-white/5 p-4 text-sm leading-6 text-slate-100">A sessão é protegida por cookie HttpOnly e o servidor valida o perfil em cada pedido.</div>
        </section>
        <section className="mx-auto w-full max-w-md rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-9">
          <h2 className="text-2xl font-bold">Iniciar sessão</h2>
          <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">Introduza o e-mail e a palavra-passe associados à sua conta.</p>
          <form className="mt-7 space-y-5" onSubmit={submit}>
            <div>
              <label htmlFor="email" className="mb-2 block text-sm font-semibold">E-mail institucional</label>
              <input id="email" type="email" autoComplete="username" required maxLength={150} value={email} onChange={(event) => setEmail(event.target.value)} placeholder="nome@instituicao.ao" className="min-h-12 w-full rounded-xl border border-slate-400 bg-white px-4 text-base text-slate-950 outline-none focus-visible:ring-4 focus-visible:ring-blue-200 dark:border-slate-600 dark:bg-slate-800 dark:text-white" />
            </div>
            <div>
              <label htmlFor="password" className="mb-2 block text-sm font-semibold">Palavra-passe</label>
              <div className="flex min-h-12 overflow-hidden rounded-xl border border-slate-400 dark:border-slate-600">
                <input id="password" type={showPassword ? 'text' : 'password'} autoComplete="current-password" required maxLength={128} value={password} onChange={(event) => setPassword(event.target.value)} placeholder="Introduza a palavra-passe" className="min-w-0 flex-1 bg-transparent px-4 text-base outline-none" />
                <button type="button" onClick={() => setShowPassword((value) => !value)} className="px-3 text-sm font-semibold text-blue-800 hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-blue-300 dark:text-blue-200 dark:hover:bg-slate-700" aria-pressed={showPassword}>{showPassword ? 'Ocultar' : 'Mostrar'}</button>
              </div>
            </div>
            {error && <div role="alert" className="flex gap-2 rounded-xl border border-red-300 bg-red-50 p-3 text-sm text-red-900 dark:border-red-800 dark:bg-red-950/40 dark:text-red-200"><AlertCircle size={18} aria-hidden="true" />{error}</div>}
            <button type="submit" disabled={loading || !email.trim() || !password} className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-blue-800 px-5 py-3 text-sm font-bold text-white hover:bg-blue-900 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-blue-300 disabled:cursor-not-allowed disabled:bg-slate-500">{loading ? 'A validar...' : 'Entrar'} {!loading && <ArrowRight size={17} aria-hidden="true" />}</button>
          </form>
          <div className="mt-7 rounded-xl bg-slate-50 p-4 text-xs leading-5 text-slate-700 dark:bg-slate-800 dark:text-slate-300">
            <p className="font-bold">Contas fictícias do seed.sql</p>
            <p className="mt-2">Administrador: admin@escola.test · Admin@2026!</p>
            <p>Coordenador: coordenador@escola.test · Coord@2026!</p>
            <p>Direcção: direccao@escola.test · Direccao@2026!</p>
          </div>
        </section>
      </div>
    </main>
  );
}

function AreaLoading() {
  return <main className="flex min-h-screen items-center justify-center bg-slate-100 dark:bg-slate-950"><p role="status" className="text-sm font-semibold">A validar as permissões...</p></main>;
}

function AccessDenied({ user, onGoHome }: { user: AuthUser; onGoHome: () => void }) {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-100 p-5 dark:bg-slate-950">
      <section className="max-w-md rounded-2xl bg-white p-7 text-center shadow dark:bg-slate-900">
        <h1 className="text-xl font-bold">Acesso não autorizado</h1>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">O perfil {user.roleLabel} não tem permissão para esta área.</p>
        <button type="button" onClick={onGoHome} className="mt-5 min-h-11 rounded-xl bg-blue-800 px-5 text-sm font-bold text-white focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-blue-300">Voltar à área de alunos</button>
      </section>
    </main>
  );
}

function AreaError({ message, onRetry }: { message: string; onRetry: () => void }) {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-100 p-5 dark:bg-slate-950">
      <section className="max-w-md rounded-2xl bg-white p-7 dark:bg-slate-900">
        <h1 className="text-xl font-bold">Não foi possível validar o perfil</h1>
        <p className="mt-2 text-sm">{message}</p>
        <button type="button" onClick={onRetry} className="mt-5 min-h-11 rounded-xl bg-blue-800 px-5 text-sm font-bold text-white focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-blue-300">Tentar novamente</button>
      </section>
    </main>
  );
}

function PageNotFound({ onGoHome }: { onGoHome: () => void }) {
  return (
    <main className="min-h-[calc(100vh-4.5rem)] bg-slate-100 px-4 py-10 text-slate-950 dark:bg-slate-950 dark:text-slate-100">
      <section className="mx-auto max-w-xl rounded-2xl bg-white p-7 shadow-sm dark:bg-slate-900">
        <h1 className="text-xl font-bold">Página não encontrada</h1>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">A secção solicitada não está disponível nesta versão da aplicação.</p>
        <button type="button" onClick={onGoHome} className="mt-5 min-h-11 rounded-xl bg-blue-800 px-5 text-sm font-bold text-white focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-blue-300">Ir para alunos</button>
      </section>
    </main>
  );
}

function SectionPlaceholder({ section }: { section: Exclude<AppSection, 'alunos' | 'medidas'> }) {
  const content: Record<Exclude<AppSection, 'alunos' | 'medidas'>, { title: string; requirement: string; description: string }> = {
    painel: {
      title: 'Painel',
      requirement: 'Visão geral da Caderneta Digital',
      description: 'Os indicadores e resumos gerais serão apresentados nesta área quando o módulo de painel for desenvolvido.',
    },
    turmas: {
      title: 'Turmas',
      requirement: 'RF03 · Em desenvolvimento',
      description: 'Esta área será integrada com a implementação de gestão de turmas. A navegação está preparada, mas ainda não existem operações deste módulo nesta entrega.',
    },
    ocorrencias: {
      title: 'Ocorrências',
      requirement: 'RF05, RF06 e RF07 · Em desenvolvimento',
      description: 'Esta área será integrada com a implementação de registo e consulta de ocorrências. Ainda não existem operações deste módulo nesta entrega.',
    },
  };
  const item = content[section];

  return (
    <main className="min-h-[calc(100vh-8rem)] bg-slate-100 px-4 py-8 text-slate-950 dark:bg-slate-950 dark:text-slate-100 sm:px-6 lg:px-8">
      <section aria-labelledby="placeholder-title" className="mx-auto max-w-4xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-8">
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-blue-800 dark:text-blue-300">{item.requirement}</p>
        <h1 id="placeholder-title" className="mt-2 text-2xl font-bold">{item.title}</h1>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-700 dark:text-slate-300">{item.description}</p>
        <p className="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm font-medium text-slate-800 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200">
          Este separador é apenas um ponto de integração. A funcionalidade será adicionada pelo responsável do respectivo requisito.
        </p>
      </section>
    </main>
  );
}

>>>>>>> 0b2bf00e3f4975365a76228b594eab58065b08c9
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
<<<<<<< HEAD
      localStorage.setItem(THEME_KEY, theme);
    } catch {
      // A preferência mantém-se apenas nesta sessão do navegador.
=======
      localStorage.setItem('caderneta-digital-theme', theme);
    } catch {
      // A preferência mantém-se em memória nesta sessão.
>>>>>>> 0b2bf00e3f4975365a76228b594eab58065b08c9
    }
  }, [theme]);

  useEffect(() => {
    let active = true;
<<<<<<< HEAD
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
=======
    authApi.me().then(({ user: currentUser }) => {
      if (!active) return;
      setUser(currentUser);
      const currentPath = window.location.pathname;
      if (currentPath === '/' || currentPath === '/login' || currentPath === currentUser.homePath) {
        navigate(alunoPath(currentUser.homePath));
      }
    }).catch((reason: unknown) => {
      if (!active) return;
      setUser(null);
      if (window.location.pathname !== '/login') navigate('/login');
      if (reason instanceof ApiError && reason.status !== 401) setAreaError(reason.message);
    }).finally(() => {
      if (active) setBooting(false);
    });
>>>>>>> 0b2bf00e3f4975365a76228b594eab58065b08c9
    return () => { active = false; };
  }, [navigate]);

  const expectedRole = useMemo(() => roleByAreaPath[areaPath(path)], [path]);

  useEffect(() => {
<<<<<<< HEAD
=======
    if (!user || path !== user.homePath) return;
    navigate(alunoPath(user.homePath));
  }, [user, path, navigate]);

  useEffect(() => {
>>>>>>> 0b2bf00e3f4975365a76228b594eab58065b08c9
    if (!user || !expectedRole || user.role !== expectedRole) return;
    let active = true;
    setAreaState('loading');
    setAreaError('');
<<<<<<< HEAD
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
=======
    authApi.validateArea(expectedRole).then(() => {
      if (active) setAreaState('allowed');
    }).catch((reason: unknown) => {
      if (!active) return;
      if (reason instanceof ApiError && reason.status === 403) setAreaState('denied');
      else if (reason instanceof ApiError && reason.status === 401) {
        setUser(null);
        navigate('/login');
      } else {
        setAreaError(reason instanceof Error ? reason.message : 'Falha inesperada ao validar permissões.');
        setAreaState('error');
      }
    });
    return () => { active = false; };
  }, [user, expectedRole, retryKey, navigate]);

  const toggleTheme = () => setTheme((current) => current === 'dark' ? 'light' : 'dark');
>>>>>>> 0b2bf00e3f4975365a76228b594eab58065b08c9

  function onAuthenticated(nextUser: AuthUser) {
    setUser(nextUser);
    setAreaState('loading');
<<<<<<< HEAD
    navigate(nextUser.homePath);
=======
    navigate(alunoPath(nextUser.homePath));
>>>>>>> 0b2bf00e3f4975365a76228b594eab58065b08c9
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

<<<<<<< HEAD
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
=======
  const goHome = () => {
    if (user) navigate(alunoPath(user.homePath));
  };

  const normalizedPath = path.replace(/\/+$/, '') || '/';
  const normalizedHomePath = user?.homePath.replace(/\/+$/, '') ?? '';
  const relativePath = user
    ? (normalizedPath === normalizedHomePath
        ? 'alunos'
        : normalizedPath.startsWith(`${normalizedHomePath}/`)
          ? normalizedPath.slice(normalizedHomePath.length + 1)
          : '')
    : '';
  const historyMatch = /^alunos\/(\d+)\/historico$/.exec(relativePath);
  const historyAlunoId = historyMatch ? Number(historyMatch[1]) : null;
  const activeSection: AppSection | null = historyAlunoId
    ? 'alunos'
    : isAppSection(relativePath)
      ? relativePath
      : null;
  if (booting) return <AreaLoading />;
  if (!user) return <LoginPage onAuthenticated={onAuthenticated} theme={theme} onToggleTheme={toggleTheme} />;
  if (!expectedRole) return <PageNotFound onGoHome={goHome} />;
  if (user.role !== expectedRole) return <AccessDenied user={user} onGoHome={goHome} />;
  if (areaState === 'loading') return <AreaLoading />;
  if (areaState === 'denied') return <AccessDenied user={user} onGoHome={goHome} />;
  if (areaState === 'error') return <AreaError message={areaError} onRetry={() => setRetryKey((value) => value + 1)} />;
  if (!activeSection) return <PageNotFound onGoHome={goHome} />;

  return (
    <div className="min-h-screen bg-slate-100 dark:bg-slate-950">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-xl focus:bg-white focus:px-4 focus:py-3 focus:text-slate-950 focus:shadow-lg focus:outline-none focus:ring-4 focus:ring-blue-500"
      >
        Saltar para o conteúdo principal
      </a>
      <Navbar
        user={user}
        activeSection={activeSection}
        theme={theme}
        onToggleTheme={toggleTheme}
        onLogout={() => void onLogout()}
        onNavigate={navigate}
        logoutError={logoutError}
      />
      <div id="main-content" tabIndex={-1} className="outline-none">
        {historyAlunoId !== null ? (
          <HistoricoAlunoPage
            alunoId={historyAlunoId}
            onBack={() => navigate(alunoPath(user.homePath))}
          />
        ) : activeSection === 'alunos' ? (
          <AlunosPage
            user={user}
            onOpenHistory={(studentId) => navigate(`${alunoPath(user.homePath)}/${studentId}/historico`)}
          />
        ) : activeSection === 'medidas' ? (
          <MedidasPage
            user={user}
            onOpenHistory={(studentId) => navigate(`${alunoPath(user.homePath)}/${studentId}/historico`)}
          />
        ) : (
          <SectionPlaceholder section={activeSection} />
        )}
      </div>
    </div>
>>>>>>> 0b2bf00e3f4975365a76228b594eab58065b08c9
  );
}
