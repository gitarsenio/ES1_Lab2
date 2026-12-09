import { ArrowRight, ShieldCheck } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { authApi, type AuthUser } from '../api';
import ThemeToggle, { type ThemeMode } from '../components/ThemeToggle';
import { Alert, fieldInput, primaryButton } from '../components/ui';

export default function LoginPage({ onAuthenticated, theme, onToggleTheme }: {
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
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-slate-100 text-slate-950 dark:bg-slate-950 dark:text-slate-100">
      <header className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-5 sm:px-6">
        <span className="flex items-center gap-3">
          <span aria-hidden="true" className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-800 text-sm font-black text-white">CD</span>
          <span className="text-sm font-bold">Caderneta Digital</span>
        </span>
        <ThemeToggle theme={theme} onToggle={onToggleTheme} compact />
      </header>

      <div className="mx-auto grid min-h-[calc(100vh-88px)] max-w-6xl items-center gap-10 px-4 pb-10 sm:px-6 lg:grid-cols-2">
        <section className="hidden rounded-3xl bg-purple-900 p-10 text-white lg:block">
          <ShieldCheck size={32} aria-hidden="true" className="text-purple-200" />
          <h1 className="mt-6 text-4xl font-bold leading-tight">Ocorrências, medidas e alunos num só lugar.</h1>
          <p className="mt-5 max-w-md text-base leading-7 text-purple-100">
            O acesso depende do perfil da conta: o coordenador trabalha com as turmas do seu turno, a Direcção consulta os registos.
          </p>
        </section>

        <section aria-labelledby="login-title" className="mx-auto w-full max-w-md rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-9">
          <h2 id="login-title" className="text-2xl font-bold">Iniciar sessão</h2>
          <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">Use o e-mail e a palavra-passe da sua conta.</p>

          <form className="mt-7 space-y-5" onSubmit={submit}>
            <div>
              <label htmlFor="email" className="block text-sm font-semibold">E-mail</label>
              <input
                id="email"
                type="email"
                autoComplete="username"
                required
                maxLength={150}
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="nome@escola.ao"
                className={fieldInput}
              />
            </div>
            <div>
              <label htmlFor="password" className="block text-sm font-semibold">Palavra-passe</label>
              <div className="mt-1.5 flex min-h-11 overflow-hidden rounded-xl border border-slate-300 bg-white dark:border-slate-600 dark:bg-slate-800">
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  required
                  maxLength={128}
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  className="min-w-0 flex-1 bg-transparent px-3 text-sm outline-none focus-visible:ring-4 focus-visible:ring-purple-200"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((value) => !value)}
                  aria-pressed={showPassword}
                  className="px-3 text-sm font-semibold text-purple-800 hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-purple-300 dark:text-purple-200 dark:hover:bg-slate-700"
                >
                  {showPassword ? 'Ocultar' : 'Mostrar'}
                </button>
              </div>
            </div>

            {error && <Alert tone="error">{error}</Alert>}

            <button type="submit" disabled={loading || !email.trim() || !password} className={`${primaryButton} w-full`}>
              {loading ? 'A validar...' : 'Entrar'}
              {!loading && <ArrowRight size={17} aria-hidden="true" />}
            </button>
          </form>
        </section>
      </div>
    </main>
  );
}
