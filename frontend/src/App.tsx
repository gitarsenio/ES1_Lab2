import { useCallback, useEffect, useMemo, useState, type FormEvent } from 'react';
import { AlertCircle, ArrowRight, CheckCircle2, LogOut, Moon, ShieldCheck, Sun } from 'lucide-react';
import { ApiError, authApi, type AuthUser, type UserRole } from './api';

type Theme = 'light' | 'dark';
type AreaState = 'loading' | 'allowed' | 'denied' | 'error';

const roleByPath: Record<string, UserRole> = {
  '/painel/administrador': 'ADMIN',
  '/painel/coordenador': 'COORDENADOR',
  '/painel/direccao': 'DIRECCAO',
};

const roleDescriptions: Record<UserRole, string> = {
  ADMIN: 'A sua identidade foi confirmada e o perfil Administrador foi validado pelo servidor.',
  COORDENADOR: 'A sua identidade foi confirmada e o perfil Coordenador de Turno foi validado pelo servidor.',
  DIRECCAO: 'A sua identidade foi confirmada e o perfil Direcção Escolar foi validado pelo servidor.',
};

function initialTheme(): Theme {
  try {
    return localStorage.getItem('caderneta-digital-theme') === 'dark' ? 'dark' : 'light';
  } catch {
    return 'light';
  }
}

function ThemeButton({ theme, onToggle }: { theme: Theme; onToggle: () => void }) {
  const dark = theme === 'dark';
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={dark ? 'Activar tema claro' : 'Activar tema escuro'}
      aria-pressed={dark}
      className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-3 text-sm font-semibold text-slate-800 shadow-sm transition hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-blue-300 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700 dark:focus-visible:ring-blue-700"
    >
      {dark ? <Sun size={17} aria-hidden="true" /> : <Moon size={17} aria-hidden="true" />}
      <span className="hidden sm:inline">{dark ? 'Tema claro' : 'Tema escuro'}</span>
    </button>
  );
}

function Brand({ compact = false }: { compact?: boolean }) {
  return (
    <div className="flex items-center gap-3">
      <span aria-hidden="true" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-blue-700 text-sm font-black tracking-tight text-white shadow-sm">CD</span>
      <span className="leading-tight">
        <span className="block text-base font-bold text-slate-950 dark:text-white">Caderneta Digital</span>
        {!compact && <span className="block text-xs font-medium text-slate-600 dark:text-slate-300">Autenticação e perfis</span>}
      </span>
    </div>
  );
}

function LoginPage({
  onAuthenticated,
  theme,
  onToggleTheme,
}: {
  onAuthenticated: (user: AuthUser) => void;
  theme: Theme;
  onToggleTheme: () => void;
}) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError('');
    setNotice('');
    setLoading(true);
    try {
      const result = await authApi.login(email, password);
      setNotice('Autenticação concluída. A abrir a área correspondente ao seu perfil.');
      onAuthenticated(result.user);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Não foi possível iniciar sessão. Tente novamente.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-slate-100 px-4 py-6 text-slate-950 dark:bg-slate-950 dark:text-slate-100 sm:px-6 lg:px-8">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-3">
        <Brand />
        <ThemeButton theme={theme} onToggle={onToggleTheme} />
      </div>

      <div className="mx-auto mt-8 grid w-full max-w-6xl overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl dark:border-slate-800 dark:bg-slate-900 md:mt-12 md:grid-cols-[1fr_0.92fr]">
        <section className="relative hidden min-h-[620px] flex-col justify-between overflow-hidden bg-slate-900 p-10 text-white md:flex lg:p-14">
          <div aria-hidden="true" className="absolute -right-24 -top-24 h-80 w-80 rounded-full border-[36px] border-blue-400/10" />
          <div aria-hidden="true" className="absolute -bottom-40 -left-28 h-[430px] w-[430px] rounded-full border-[48px] border-white/5" />
          <div className="relative z-10"><BrandOnDark /></div>
          <div className="relative z-10 max-w-lg">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-200">Acesso seguro</p>
            <h1 className="mt-4 text-4xl font-bold leading-tight lg:text-5xl">Uma entrada. <span className="text-blue-300">Três perfis.</span></h1>
            <p className="mt-6 max-w-md text-base leading-7 text-slate-200">
              O sistema confirma a identidade do utilizador e valida o perfil antes de permitir o acesso à respectiva área.
            </p>
            <div className="mt-8 flex items-start gap-3 rounded-2xl border border-white/15 bg-white/5 p-4">
              <ShieldCheck className="mt-0.5 shrink-0 text-blue-200" size={21} aria-hidden="true" />
              <p className="text-sm leading-6 text-slate-100">A sessão é protegida por cookie HttpOnly e token de acesso com validade limitada.</p>
            </div>
          </div>
          <p className="relative z-10 text-xs text-slate-300">ISPTEC · Engenharia de Software I · 2026/2027</p>
        </section>

        <section className="flex items-center justify-center px-5 py-10 sm:px-10 lg:px-14">
          <div className="w-full max-w-md">
            <div className="mb-8 md:hidden"><Brand /></div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-blue-800 dark:text-blue-300">Identificação do utilizador</p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-950 dark:text-white">Iniciar sessão</h2>
            <p className="mt-3 text-sm leading-6 text-slate-700 dark:text-slate-300">Introduza o seu e-mail e a palavra-passe associados à sua conta.</p>

            <form className="mt-8 space-y-5" onSubmit={submit} noValidate>
              <div>
                <label htmlFor="email" className="mb-2 block text-sm font-semibold text-slate-900 dark:text-slate-100">E-mail institucional <span aria-hidden="true">*</span></label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="username"
                  inputMode="email"
                  required
                  maxLength={150}
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="nome@instituicao.ao"
                  aria-describedby="email-help"
                  className="min-h-12 w-full rounded-xl border border-slate-400 bg-white px-4 text-base text-slate-950 placeholder:text-slate-500 outline-none transition focus:border-blue-700 focus:ring-4 focus:ring-blue-200 dark:border-slate-600 dark:bg-slate-800 dark:text-white dark:placeholder:text-slate-400 dark:focus:border-blue-400 dark:focus:ring-blue-900"
                />
                <p id="email-help" className="mt-1.5 text-xs text-slate-600 dark:text-slate-300">Utilize o endereço registado na base de dados.</p>
              </div>

              <div>
                <label htmlFor="password" className="mb-2 block text-sm font-semibold text-slate-900 dark:text-slate-100">Palavra-passe <span aria-hidden="true">*</span></label>
                <div className="flex min-h-12 overflow-hidden rounded-xl border border-slate-400 bg-white focus-within:border-blue-700 focus-within:ring-4 focus-within:ring-blue-200 dark:border-slate-600 dark:bg-slate-800 dark:focus-within:border-blue-400 dark:focus-within:ring-blue-900">
                  <input
                    id="password"
                    name="password"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="current-password"
                    required
                    maxLength={128}
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    className="min-w-0 flex-1 bg-transparent px-4 text-base text-slate-950 placeholder:text-slate-500 outline-none dark:text-white dark:placeholder:text-slate-400"
                    placeholder="Introduza a palavra-passe"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((current) => !current)}
                    aria-label={showPassword ? 'Ocultar palavra-passe' : 'Mostrar palavra-passe'}
                    aria-pressed={showPassword}
                    className="min-w-20 px-3 text-sm font-bold text-blue-800 hover:bg-blue-50 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-inset focus-visible:ring-blue-300 dark:text-blue-200 dark:hover:bg-slate-700"
                  >{showPassword ? 'Ocultar' : 'Mostrar'}</button>
                </div>
              </div>

              {error && (
                <div role="alert" aria-live="assertive" className="flex gap-3 rounded-xl border border-red-300 bg-red-50 p-3 text-sm text-red-900 dark:border-red-800 dark:bg-red-950/50 dark:text-red-200">
                  <AlertCircle size={19} className="mt-0.5 shrink-0" aria-hidden="true" />
                  <p>{error}</p>
                </div>
              )}
              {notice && <p role="status" className="text-sm font-medium text-green-800 dark:text-green-300">{notice}</p>}

              <button
                type="submit"
                disabled={loading || !email.trim() || !password}
                className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-blue-800 px-5 py-3 text-sm font-bold text-white shadow-md transition hover:bg-blue-900 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-blue-300 disabled:cursor-not-allowed disabled:bg-slate-500 dark:bg-blue-700 dark:hover:bg-blue-600 dark:focus-visible:ring-blue-900"
              >
                {loading ? 'A validar credenciais...' : 'Entrar na Caderneta'}
                {!loading && <ArrowRight size={17} aria-hidden="true" />}
              </button>
            </form>

            <section aria-labelledby="demo-title" className="mt-8 rounded-2xl border border-slate-300 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-800">
              <h3 id="demo-title" className="text-sm font-bold text-slate-900 dark:text-white">Contas fictícias de demonstração</h3>
              <p className="mt-1 text-xs leading-5 text-slate-700 dark:text-slate-300">Estas credenciais correspondem aos registos inseridos pelo ficheiro SQL seed.sql.</p>
              <div className="mt-3 space-y-2 text-xs text-slate-800 dark:text-slate-200">
                <DemoCredential role="Administrador" email="admin@escola.test" password="Admin@2026!" onUse={(e, p) => { setEmail(e); setPassword(p); setError(''); }} />
                <DemoCredential role="Coordenador" email="coordenador@escola.test" password="Coord@2026!" onUse={(e, p) => { setEmail(e); setPassword(p); setError(''); }} />
                <DemoCredential role="Direcção" email="direccao@escola.test" password="Direccao@2026!" onUse={(e, p) => { setEmail(e); setPassword(p); setError(''); }} />
              </div>
            </section>

            <p className="mt-6 text-center text-xs leading-5 text-slate-600 dark:text-slate-400">Os dados de demonstração são fictícios. Esta entrega implementa exclusivamente o RF01 e os RNFs aplicáveis.</p>
          </div>
        </section>
      </div>
    </main>
  );
}

function BrandOnDark() {
  return <div className="flex items-center gap-3"><span aria-hidden="true" className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-600 text-base font-black text-white">CD</span><span className="text-lg font-bold text-white">Caderneta Digital</span></div>;
}

function DemoCredential({
  role, email, password, onUse,
}: { role: string; email: string; password: string; onUse: (email: string, password: string) => void }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 pt-2 first:border-0 first:pt-0 dark:border-slate-700">
      <div><span className="font-semibold">{role}:</span><p className="mt-0.5 font-mono">{email}</p><p className="font-mono">{password}</p></div>
      <button type="button" onClick={() => onUse(email, password)} className="min-h-9 rounded-lg border border-slate-400 bg-white px-3 text-xs font-bold text-slate-900 hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-blue-300 dark:border-slate-600 dark:bg-slate-900 dark:text-white dark:hover:bg-slate-700">Usar conta</button>
    </div>
  );
}

function DashboardPage({
  user,
  area,
  theme,
  onToggleTheme,
  onLogout,
}: {
  user: AuthUser;
  area: string;
  theme: Theme;
  onToggleTheme: () => void;
  onLogout: () => Promise<void>;
}) {
  const [loggingOut, setLoggingOut] = useState(false);
  const [logoutError, setLogoutError] = useState('');

  async function handleLogout() {
    setLoggingOut(true);
    setLogoutError('');
    try {
      await onLogout();
    } catch (error) {
      setLogoutError(error instanceof Error ? error.message : 'Não foi possível terminar a sessão.');
      setLoggingOut(false);
    }
  }

  return (
    <main className="min-h-screen bg-slate-100 text-slate-950 dark:bg-slate-950 dark:text-slate-100">
      <header className="border-b border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
        <div className="mx-auto flex min-h-20 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
          <Brand />
          <div className="flex items-center gap-2 sm:gap-3">
            <ThemeButton theme={theme} onToggle={onToggleTheme} />
            <button type="button" onClick={handleLogout} disabled={loggingOut} className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-slate-900 px-3 text-sm font-bold text-white hover:bg-slate-700 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-blue-300 disabled:opacity-60 dark:bg-slate-700 dark:hover:bg-slate-600">
              <LogOut size={17} aria-hidden="true" /><span className="hidden sm:inline">{loggingOut ? 'A sair...' : 'Terminar sessão'}</span><span className="sm:hidden">Sair</span>
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
        <nav aria-label="Localização" className="text-sm text-slate-600 dark:text-slate-300"><span>Caderneta Digital</span><span aria-hidden="true" className="px-2">/</span><span className="font-semibold text-slate-950 dark:text-white">Área inicial</span></nav>
        <section className="mt-6 rounded-3xl bg-slate-900 p-6 text-white shadow-lg sm:p-10">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-blue-200">Sessão autenticada</p>
          <h1 className="mt-3 text-3xl font-bold sm:text-4xl">Bem-vindo(a), {user.name}.</h1>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-200 sm:text-base">{roleDescriptions[user.role]}</p>
          <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-blue-200/30 bg-blue-400/10 px-4 py-2 text-sm font-semibold text-blue-100">
            <ShieldCheck size={17} aria-hidden="true" /> {user.roleLabel}
          </div>
        </section>

        <section aria-labelledby="access-title" className="mt-7 grid gap-5 md:grid-cols-[1.2fr_0.8fr]">
          <div className="rounded-2xl border border-slate-300 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-900 sm:p-8">
            <div className="flex items-start gap-3">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-green-100 text-green-900 dark:bg-green-950 dark:text-green-200"><CheckCircle2 size={22} aria-hidden="true" /></span>
              <div>
                <h2 id="access-title" className="text-lg font-bold text-slate-950 dark:text-white">{area}</h2>
                <p className="mt-1 text-sm leading-6 text-slate-700 dark:text-slate-300">O servidor confirmou a sessão e autorizou o acesso para o perfil associado à sua conta.</p>
              </div>
            </div>
            <dl className="mt-6 grid gap-4 border-t border-slate-200 pt-5 text-sm dark:border-slate-700 sm:grid-cols-2">
              <div><dt className="font-semibold text-slate-600 dark:text-slate-300">Utilizador</dt><dd className="mt-1 break-all font-medium text-slate-950 dark:text-white">{user.email}</dd></div>
              <div><dt className="font-semibold text-slate-600 dark:text-slate-300">Perfil</dt><dd className="mt-1 font-medium text-slate-950 dark:text-white">{user.roleLabel}</dd></div>
            </dl>
          </div>
          <aside className="rounded-2xl border border-blue-300 bg-blue-50 p-6 dark:border-blue-900 dark:bg-blue-950/40 sm:p-8">
            <h2 className="text-base font-bold text-slate-950 dark:text-white">Âmbito desta entrega</h2>
            <p className="mt-3 text-sm leading-6 text-slate-800 dark:text-slate-200">Esta versão implementa apenas o RF01 — Autenticação e Perfis — e os requisitos não funcionais aplicáveis. Os módulos dos restantes requisitos funcionais não fazem parte desta entrega.</p>
            <p className="mt-4 text-xs font-semibold text-slate-700 dark:text-slate-300">Nenhuma operação de gestão escolar está disponível nesta versão.</p>
          </aside>
        </section>

        {logoutError && <p role="alert" className="mt-5 rounded-xl border border-red-300 bg-red-50 p-3 text-sm text-red-900 dark:border-red-800 dark:bg-red-950/50 dark:text-red-200">{logoutError}</p>}
        <p className="mt-8 text-center text-xs text-slate-600 dark:text-slate-400">ISPTEC · Engenharia de Software I · Caderneta Digital</p>
      </div>
    </main>
  );
}

function AccessDenied({ user, onGoHome }: { user: AuthUser; onGoHome: () => void }) {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-100 px-4 py-10 dark:bg-slate-950">
      <section className="w-full max-w-lg rounded-3xl border border-red-300 bg-white p-8 shadow-xl dark:border-red-900 dark:bg-slate-900">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-red-100 text-red-900 dark:bg-red-950 dark:text-red-200"><AlertCircle size={24} aria-hidden="true" /></div>
        <h1 className="mt-5 text-2xl font-bold text-slate-950 dark:text-white">Acesso não autorizado</h1>
        <p className="mt-3 text-sm leading-6 text-slate-700 dark:text-slate-300">A conta <strong>{user.email}</strong> está autenticada como <strong>{user.roleLabel}</strong>, mas não tem permissão para abrir esta área.</p>
        <button type="button" onClick={onGoHome} className="mt-6 min-h-11 rounded-xl bg-blue-800 px-5 text-sm font-bold text-white hover:bg-blue-900 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-blue-300">Ir para a minha área</button>
      </section>
    </main>
  );
}

function AreaLoading() {
  return <main className="flex min-h-screen items-center justify-center bg-slate-100 dark:bg-slate-950"><p role="status" className="rounded-xl border border-slate-300 bg-white px-5 py-4 text-sm font-semibold text-slate-800 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100">A validar o perfil e as permissões...</p></main>;
}

function AreaError({ message, onRetry }: { message: string; onRetry: () => void }) {
  return <main className="flex min-h-screen items-center justify-center bg-slate-100 px-4 dark:bg-slate-950"><section className="w-full max-w-lg rounded-2xl border border-red-300 bg-white p-6 dark:border-red-900 dark:bg-slate-900"><h1 className="text-xl font-bold text-slate-950 dark:text-white">Não foi possível validar o acesso</h1><p role="alert" className="mt-3 text-sm leading-6 text-slate-700 dark:text-slate-300">{message}</p><button type="button" onClick={onRetry} className="mt-5 min-h-11 rounded-xl bg-blue-800 px-4 text-sm font-bold text-white hover:bg-blue-900 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-blue-300">Tentar novamente</button></section></main>;
}

export default function App() {
  const [theme, setTheme] = useState<Theme>(initialTheme);
  const [user, setUser] = useState<AuthUser | null>(null);
  const [booting, setBooting] = useState(true);
  const [path, setPath] = useState(window.location.pathname);
  const [areaState, setAreaState] = useState<AreaState>('loading');
  const [areaLabel, setAreaLabel] = useState('');
  const [areaError, setAreaError] = useState('');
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
    const root = document.documentElement;
    root.classList.toggle('dark', theme === 'dark');
    root.dataset.theme = theme;
    try { localStorage.setItem('caderneta-digital-theme', theme); } catch { /* O tema funciona mesmo sem persistência local. */ }
  }, [theme]);

  useEffect(() => {
    let active = true;
    authApi.me()
      .then(({ user: currentUser }) => {
        if (!active) return;
        setUser(currentUser);
        const current = window.location.pathname;
        if (current === '/' || current === '/login') navigate(currentUser.homePath);
      })
      .catch((error: unknown) => {
        if (!active) return;
        setUser(null);
        if (window.location.pathname !== '/login') navigate('/login');
        if (error instanceof ApiError && error.status !== 401) setAreaError(error.message);
      })
      .finally(() => { if (active) setBooting(false); });
    return () => { active = false; };
  }, [navigate]);

  const expectedRole = useMemo(() => roleByPath[path], [path]);
  useEffect(() => {
    if (!user || !expectedRole || user.role !== expectedRole) return;
    let active = true;
    setAreaState('loading');
    setAreaError('');
    authApi.validateArea(expectedRole)
      .then((result) => {
        if (!active) return;
        setAreaLabel(result.area);
        setAreaState('allowed');
      })
      .catch((error: unknown) => {
        if (!active) return;
        if (error instanceof ApiError && error.status === 403) setAreaState('denied');
        else if (error instanceof ApiError && error.status === 401) {
          setUser(null);
          navigate('/login');
        } else {
          setAreaError(error instanceof Error ? error.message : 'Falha inesperada ao validar permissões.');
          setAreaState('error');
        }
      });
    return () => { active = false; };
  }, [user, expectedRole, path, retryKey, navigate]);

  const toggleTheme = () => setTheme((current) => current === 'dark' ? 'light' : 'dark');

  async function onAuthenticated(nextUser: AuthUser) {
    setUser(nextUser);
    navigate(nextUser.homePath);
  }

  async function onLogout() {
    await authApi.logout();
    setUser(null);
    setAreaState('loading');
    navigate('/login');
  }

  if (booting) return <main className="flex min-h-screen items-center justify-center bg-slate-100 dark:bg-slate-950"><p role="status" className="text-sm font-semibold text-slate-800 dark:text-slate-100">A verificar a sessão...</p></main>;
  if (!user) return <LoginPage onAuthenticated={onAuthenticated} theme={theme} onToggleTheme={toggleTheme} />;
  if (!expectedRole) return <AccessDenied user={user} onGoHome={() => navigate(user.homePath)} />;
  if (user.role !== expectedRole) return <AccessDenied user={user} onGoHome={() => navigate(user.homePath)} />;
  if (areaState === 'loading') return <AreaLoading />;
  if (areaState === 'denied') return <AccessDenied user={user} onGoHome={() => navigate(user.homePath)} />;
  if (areaState === 'error') return <AreaError message={areaError} onRetry={() => setRetryKey((value) => value + 1)} />;
  return <DashboardPage user={user} area={areaLabel} theme={theme} onToggleTheme={toggleTheme} onLogout={onLogout} />;
}
