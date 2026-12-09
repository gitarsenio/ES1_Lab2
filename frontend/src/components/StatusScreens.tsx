import type { AuthUser } from '../api';
import { secondaryButton, primaryButton } from './ui';

function FullScreen({ children }: { children: React.ReactNode }) {
  return <main className="flex min-h-screen items-center justify-center bg-slate-100 p-5 dark:bg-slate-950">{children}</main>;
}

export function AreaLoading() {
  return (
    <FullScreen>
      <p role="status" className="text-sm font-semibold text-slate-700 dark:text-slate-200">A validar as permissões...</p>
    </FullScreen>
  );
}

export function AccessDenied({ user, onGoHome }: { user: AuthUser; onGoHome: () => void }) {
  return (
    <FullScreen>
      <section className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-7 text-center shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <h1 className="text-xl font-bold">Acesso não autorizado</h1>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">O perfil {user.roleLabel} não tem acesso a esta área.</p>
        <button type="button" onClick={onGoHome} className={`${primaryButton} mt-6`}>Voltar ao painel</button>
      </section>
    </FullScreen>
  );
}

export function AreaError({ message, onRetry }: { message: string; onRetry: () => void }) {
  return (
    <FullScreen>
      <section className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-7 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <h1 className="text-xl font-bold">Não foi possível validar o perfil</h1>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{message}</p>
        <button type="button" onClick={onRetry} className={`${primaryButton} mt-6`}>Tentar novamente</button>
      </section>
    </FullScreen>
  );
}

export function PageNotFound({ onGoHome }: { onGoHome: () => void }) {
  return (
    <FullScreen>
      <section className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-7 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <h1 className="text-xl font-bold">Página não encontrada</h1>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">O endereço indicado não corresponde a nenhuma secção da aplicação.</p>
        <button type="button" onClick={onGoHome} className={`${secondaryButton} mt-6`}>Ir para o painel</button>
      </section>
    </FullScreen>
  );
}
