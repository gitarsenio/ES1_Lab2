import { Moon, Sun } from 'lucide-react';

export type ThemeMode = 'light' | 'dark';

export default function ThemeToggle({ theme, onToggle, compact = false, fullWidth = false }: {
  theme: ThemeMode;
  onToggle: () => void;
  compact?: boolean;
  fullWidth?: boolean;
}) {
  const dark = theme === 'dark';
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={dark ? 'Activar tema claro' : 'Activar tema escuro'}
      aria-pressed={dark}
      className={`inline-flex min-h-11 min-w-11 items-center gap-2 rounded-xl px-3 text-sm font-semibold whitespace-nowrap text-slate-700 hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-purple-300 dark:text-slate-200 dark:hover:bg-slate-800 ${fullWidth ? "w-full justify-start" : "justify-center"}`}
    >
      {dark ? <Sun size={18} aria-hidden="true" /> : <Moon size={18} aria-hidden="true" />}
      {!compact && <span>{dark ? 'Tema claro' : 'Tema escuro'}</span>}
    </button>
  );
}
