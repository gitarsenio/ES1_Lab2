import {
    AlertCircle, CheckCircle2, ClipboardCheck, History, Pencil, Plus, Search, Trash2, X,
} from 'lucide-react';
import { useEffect, useRef, useState, type FormEvent } from 'react';
import type { AuthUser } from '../api';
import type { EstadoMedida } from '../services/alunosApi';
import {
    medidasApi,
    type MedidaItem,
    type MedidaPayload,
    type OcorrenciaAlunoOption,
} from '../services/medidasApi';

const MEDIDA_SUGESTOES = [
  'Advertência Verbal',
  'Advertência Escrita',
  'Convocatória ao Encarregado de Educação',
  'Termo de Compromisso Disciplinar',
  'Suspensão Preventiva',
  'Acompanhamento Psicopedagógico',
];

function todayIso(): string {
  return new Date().toISOString().slice(0, 10);
}

function emptyPayload(): MedidaPayload {
  return {
    ocorrenciaAlunoId: 0,
    designacao: '',
    descricao: '',
    dataAplicacao: todayIso(),
    prazo: '',
    estado: 'PENDENTE',
    observacoes: '',
  };
}

function MedidaForm({
  medida,
  envolvidos,
  onClose,
  onSave,
}: {
  medida: MedidaItem | null;
  envolvidos: OcorrenciaAlunoOption[];
  onClose: () => void;
  onSave: (payload: MedidaPayload) => Promise<void>;
}) {
  const [form, setForm] = useState<MedidaPayload>(() =>
    medida
      ? {
          ocorrenciaAlunoId: medida.id_ocorrencia_aluno,
          designacao: medida.designacao,
          descricao: medida.descricao,
          dataAplicacao: medida.data_aplicacao,
          prazo: medida.prazo ?? '',
          estado: medida.estado,
          observacoes: medida.observacoes ?? '',
        }
      : emptyPayload(),
  );
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const firstInput = useRef<HTMLSelectElement>(null);
  const dialogRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null;
    firstInput.current?.focus();
    return () => previouslyFocused?.focus();
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && !saving) {
        onClose();
        return;
      }
      if (event.key !== 'Tab') return;
      const focusable = dialogRef.current?.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );
      if (!focusable?.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose, saving]);

  function change<K extends keyof MedidaPayload>(key: K, value: MedidaPayload[K]) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError('');
    setSaving(true);
    try {
      await onSave(form);
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : 'Não foi possível guardar a medida.');
      setSaving(false);
    }
  }

  const fieldClass =
<<<<<<< HEAD
    'mt-1 min-h-11 w-full rounded-xl border border-slate-300 bg-white px-3 text-sm text-slate-950 outline-none focus-visible:ring-4 focus-visible:ring-purple-200 dark:border-slate-600 dark:bg-slate-800 dark:text-white';
=======
    'mt-1 min-h-11 w-full rounded-xl border border-slate-300 bg-white px-3 text-sm text-slate-950 outline-none focus-visible:ring-4 focus-visible:ring-blue-200 dark:border-slate-600 dark:bg-slate-800 dark:text-white';
>>>>>>> 0b2bf00e3f4975365a76228b594eab58065b08c9

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-slate-950/60 p-0 sm:items-center sm:p-4"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget && !saving) onClose();
      }}
    >
      <section
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="medida-form-title"
        className="max-h-[94vh] w-full max-w-2xl overflow-y-auto rounded-t-3xl bg-white p-5 shadow-2xl dark:bg-slate-900 sm:rounded-3xl sm:p-7"
      >
        <div className="mb-5 flex items-center justify-between gap-3">
          <div>
<<<<<<< HEAD
            <p className="text-xs font-bold uppercase tracking-wide text-purple-700 dark:text-purple-300">
=======
            <p className="text-xs font-bold uppercase tracking-wide text-blue-700 dark:text-blue-300">
>>>>>>> 0b2bf00e3f4975365a76228b594eab58065b08c9
              {medida ? 'Acompanhamento de medida (RF09)' : 'Aplicação de medida (RF08)'}
            </p>
            <h2 id="medida-form-title" className="mt-1 text-xl font-bold">
              {medida ? 'Actualizar medida e cumprimento' : 'Nova medida disciplinar'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            disabled={saving}
            aria-label="Fechar formulário"
<<<<<<< HEAD
            className="rounded-lg p-2 hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-purple-300 dark:hover:bg-slate-800"
=======
            className="rounded-lg p-2 hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-blue-300 dark:hover:bg-slate-800"
>>>>>>> 0b2bf00e3f4975365a76228b594eab58065b08c9
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>

        <form onSubmit={submit} className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="text-sm font-semibold sm:col-span-2">
              Aluno e ocorrência associada
              <select
                ref={firstInput}
                className={fieldClass}
                value={form.ocorrenciaAlunoId || ''}
                onChange={(e) => change('ocorrenciaAlunoId', Number(e.target.value))}
                required
              >
                <option value="" disabled>
                  Seleccione o aluno envolvido numa ocorrência
                </option>
                {envolvidos.map((item) => (
                  <option key={item.id_ocorrencia_aluno} value={item.id_ocorrencia_aluno}>
                    {item.aluno_nome} ({item.turma}) — {item.ocorrencia_tipo} (
                    {new Date(`${item.data_ocorrencia}T00:00:00`).toLocaleDateString('pt-PT')})
                  </option>
                ))}
              </select>
            </label>

            <label className="text-sm font-semibold sm:col-span-2">
              Designação da medida
              <input
                list="medida-sugestoes"
                className={fieldClass}
                value={form.designacao}
                onChange={(e) => change('designacao', e.target.value)}
                placeholder="Ex.: Convocatória ao Encarregado de Educação"
                required
                maxLength={120}
              />
              <datalist id="medida-sugestoes">
                {MEDIDA_SUGESTOES.map((item) => (
                  <option key={item} value={item} />
                ))}
              </datalist>
            </label>

            <label className="text-sm font-semibold">
              Data de aplicação
              <input
                type="date"
                className={fieldClass}
                value={form.dataAplicacao}
                onChange={(e) => change('dataAplicacao', e.target.value)}
                required
              />
            </label>

            <label className="text-sm font-semibold">
              Prazo de cumprimento <span className="font-normal text-slate-500">(opcional)</span>
              <input
                type="date"
                className={fieldClass}
                value={form.prazo}
                min={form.dataAplicacao || undefined}
                onChange={(e) => change('prazo', e.target.value)}
              />
            </label>

            <label className="text-sm font-semibold sm:col-span-2">
              Estado de cumprimento
              <select
                className={fieldClass}
                value={form.estado}
                onChange={(e) => change('estado', e.target.value as EstadoMedida)}
              >
                <option value="PENDENTE">Pendente</option>
                <option value="EM_CURSO">Em curso</option>
                <option value="CUMPRIDA">Cumprida</option>
                <option value="INCUMPRIDA">Incumprida</option>
              </select>
            </label>

            <label className="text-sm font-semibold sm:col-span-2">
              Descrição da medida e decisão tomada
              <textarea
                className={`${fieldClass} min-h-24 py-3`}
                value={form.descricao}
                onChange={(e) => change('descricao', e.target.value)}
                placeholder="Descreva os termos da medida aplicada ao aluno..."
                required
                rows={3}
              />
            </label>

            <label className="text-sm font-semibold sm:col-span-2">
              Observações de acompanhamento <span className="font-normal text-slate-500">(opcional)</span>
              <textarea
                className={`${fieldClass} min-h-20 py-3`}
                value={form.observacoes}
                onChange={(e) => change('observacoes', e.target.value)}
                placeholder="Registe evidências de cumprimento, contactos realizados ou justificações..."
                rows={2}
              />
            </label>
          </div>

          {error && (
            <p
              role="alert"
              className="rounded-xl border border-red-300 bg-red-50 p-3 text-sm text-red-900 dark:border-red-800 dark:bg-red-950/40 dark:text-red-200"
            >
              {error}
            </p>
          )}

          <div className="flex flex-col-reverse gap-2 border-t border-slate-200 pt-4 dark:border-slate-700 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={onClose}
              disabled={saving}
              className="min-h-11 rounded-xl border border-slate-300 px-5 text-sm font-semibold hover:bg-slate-50 dark:border-slate-600 dark:hover:bg-slate-800"
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={saving || !form.ocorrenciaAlunoId}
<<<<<<< HEAD
              className="min-h-11 rounded-xl bg-purple-800 px-5 text-sm font-bold text-white hover:bg-purple-900 disabled:opacity-60"
=======
              className="min-h-11 rounded-xl bg-blue-800 px-5 text-sm font-bold text-white hover:bg-blue-900 disabled:opacity-60"
>>>>>>> 0b2bf00e3f4975365a76228b594eab58065b08c9
            >
              {saving ? 'A guardar...' : 'Guardar medida'}
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}

export default function MedidasPage({
  user,
  onOpenHistory,
}: {
  user: AuthUser;
  onOpenHistory?: (studentId: number) => void;
}) {
  const [medidas, setMedidas] = useState<MedidaItem[]>([]);
  const [envolvidos, setEnvolvidos] = useState<OcorrenciaAlunoOption[]>([]);
  const [search, setSearch] = useState('');
  const [stateFilter, setStateFilter] = useState('TODOS');
  const [loading, setLoading] = useState(true);
  const [refresh, setRefresh] = useState(0);
  const [notice, setNotice] = useState('');
  const [error, setError] = useState('');
  const [editing, setEditing] = useState<MedidaItem | null>(null);
  const [creating, setCreating] = useState(false);

  const canManage = user.role === 'ADMIN' || user.role === 'COORDENADOR';

  useEffect(() => {
    medidasApi
      .envolvidos()
      .then((result) => setEnvolvidos(result.envolvidos))
      .catch((reason) => {
        setError(reason instanceof Error ? reason.message : 'Não foi possível carregar as ocorrências.');
      });
  }, []);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError('');
    medidasApi
      .list({ search, estado: stateFilter })
      .then((result) => {
        if (active) setMedidas(result.medidas);
      })
      .catch((reason: unknown) => {
        if (active) setError(reason instanceof Error ? reason.message : 'Não foi possível carregar as medidas.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [search, stateFilter, refresh]);

  async function saveMedida(payload: MedidaPayload) {
    if (editing) {
      const result = await medidasApi.update(editing.id_medida, payload);
      setNotice(result.message);
    } else {
      const result = await medidasApi.create(payload);
      setNotice(result.message);
    }
    setEditing(null);
    setCreating(false);
    setRefresh((value) => value + 1);
  }

  async function removeMedida(medida: MedidaItem) {
    const accepted = window.confirm(
      `Confirma a remoção da medida "${medida.designacao}" aplicada a ${medida.aluno_nome}?`,
    );
    if (!accepted) return;
    setError('');
    setNotice('');
    try {
      const result = await medidasApi.remove(medida.id_medida);
      setNotice(result.message);
      setRefresh((value) => value + 1);
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : 'Não foi possível remover a medida.');
    }
  }

  const pendentes = medidas.filter((m) => m.estado === 'PENDENTE').length;
  const emCurso = medidas.filter((m) => m.estado === 'EM_CURSO').length;
  const cumpridas = medidas.filter((m) => m.estado === 'CUMPRIDA').length;
  const incumpridas = medidas.filter((m) => m.estado === 'INCUMPRIDA').length;

  const heading = user.role === 'DIRECCAO' ? 'Consulta de medidas aplicadas' : 'Gestão e acompanhamento de medidas';

  return (
    <main className="min-h-[calc(100vh-4.5rem)] bg-slate-100 text-slate-950 dark:bg-slate-950 dark:text-slate-100">
      <div className="mx-auto max-w-7xl px-4 py-7 sm:px-6 sm:py-9 lg:px-8">
        <nav aria-label="Localização" className="text-sm text-slate-600 dark:text-slate-300">
          Caderneta Digital <span aria-hidden="true" className="px-2">/</span>
          <span className="font-semibold text-slate-950 dark:text-white">Medidas</span>
        </nav>

        <section className="mt-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
<<<<<<< HEAD
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-purple-800 dark:text-purple-300">
=======
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-blue-800 dark:text-blue-300">
>>>>>>> 0b2bf00e3f4975365a76228b594eab58065b08c9
              {user.roleLabel}
              {user.role === 'COORDENADOR' ? ' · Turno atribuído' : ''}
            </p>
            <h1 className="mt-2 text-3xl font-bold tracking-tight">{heading}</h1>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600 dark:text-slate-300">
              {user.role === 'DIRECCAO'
                ? 'Acompanhe as medidas aplicadas aos alunos envolvidos em ocorrências em modo de leitura.'
                : 'Aplique medidas disciplinares aos alunos envolvidos em ocorrências e acompanhe o respectivo cumprimento.'}
            </p>
          </div>
          {canManage && (
            <button
              type="button"
              onClick={() => {
                setCreating(true);
                setNotice('');
                setError('');
              }}
<<<<<<< HEAD
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-purple-800 px-5 text-sm font-bold text-white shadow-sm hover:bg-purple-900 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-purple-300"
=======
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-blue-800 px-5 text-sm font-bold text-white shadow-sm hover:bg-blue-900 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-blue-300"
>>>>>>> 0b2bf00e3f4975365a76228b594eab58065b08c9
            >
              <Plus size={18} aria-hidden="true" />
              Aplicar medida
            </button>
          )}
        </section>

        {/* Indicadores rápidos de acompanhamento (RF09) */}
        <section aria-label="Resumo do estado das medidas" className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">Pendentes</p>
            <p className="mt-1 text-2xl font-bold text-amber-700 dark:text-amber-300">{pendentes}</p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">Em curso</p>
<<<<<<< HEAD
            <p className="mt-1 text-2xl font-bold text-purple-700 dark:text-purple-300">{emCurso}</p>
=======
            <p className="mt-1 text-2xl font-bold text-blue-700 dark:text-blue-300">{emCurso}</p>
>>>>>>> 0b2bf00e3f4975365a76228b594eab58065b08c9
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">Cumpridas</p>
            <p className="mt-1 text-2xl font-bold text-green-700 dark:text-green-300">{cumpridas}</p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">Incumpridas</p>
            <p className="mt-1 text-2xl font-bold text-red-700 dark:text-red-300">{incumpridas}</p>
          </div>
        </section>

        <section
          aria-label="Filtros de medidas"
          className="mt-5 grid gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:grid-cols-[minmax(240px,1fr)_220px]"
        >
          <label className="text-sm font-semibold">
            Pesquisar por aluno, medida ou ocorrência
            <span className="relative mt-1 block">
              <Search size={17} aria-hidden="true" className="absolute left-3 top-3.5 text-slate-500" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Escreva para pesquisar..."
<<<<<<< HEAD
                className="min-h-11 w-full rounded-xl border border-slate-300 bg-white pl-10 pr-3 text-sm font-normal outline-none focus-visible:ring-4 focus-visible:ring-purple-200 dark:border-slate-600 dark:bg-slate-800"
=======
                className="min-h-11 w-full rounded-xl border border-slate-300 bg-white pl-10 pr-3 text-sm font-normal outline-none focus-visible:ring-4 focus-visible:ring-blue-200 dark:border-slate-600 dark:bg-slate-800"
>>>>>>> 0b2bf00e3f4975365a76228b594eab58065b08c9
              />
            </span>
          </label>
          <label className="text-sm font-semibold">
            Estado de cumprimento
            <select
              value={stateFilter}
              onChange={(e) => setStateFilter(e.target.value)}
<<<<<<< HEAD
              className="mt-1 min-h-11 w-full rounded-xl border border-slate-300 bg-white px-3 text-sm font-normal outline-none focus-visible:ring-4 focus-visible:ring-purple-200 dark:border-slate-600 dark:bg-slate-800"
=======
              className="mt-1 min-h-11 w-full rounded-xl border border-slate-300 bg-white px-3 text-sm font-normal outline-none focus-visible:ring-4 focus-visible:ring-blue-200 dark:border-slate-600 dark:bg-slate-800"
>>>>>>> 0b2bf00e3f4975365a76228b594eab58065b08c9
            >
              <option value="TODOS">Todos os estados</option>
              <option value="PENDENTE">Pendente</option>
              <option value="EM_CURSO">Em curso</option>
              <option value="CUMPRIDA">Cumprida</option>
              <option value="INCUMPRIDA">Incumprida</option>
            </select>
          </label>
        </section>

        {notice && (
          <p
            role="status"
            className="mt-4 flex items-center gap-2 rounded-xl border border-green-300 bg-green-50 p-3 text-sm text-green-900 dark:border-green-800 dark:bg-green-950/30 dark:text-green-200"
          >
            <CheckCircle2 size={18} aria-hidden="true" />
            {notice}
          </p>
        )}
        {error && (
          <div
            role="alert"
            className="mt-4 flex items-center gap-2 rounded-xl border border-red-300 bg-red-50 p-3 text-sm text-red-900 dark:border-red-800 dark:bg-red-950/30 dark:text-red-200"
          >
            <AlertCircle size={18} aria-hidden="true" />
            {error}
          </div>
        )}

        <section
          className="mt-5 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900"
          aria-labelledby="medidas-list-title"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 px-4 py-4 dark:border-slate-800 sm:px-5">
            <div className="flex items-center gap-2">
<<<<<<< HEAD
              <ClipboardCheck size={19} className="text-purple-700 dark:text-purple-300" aria-hidden="true" />
=======
              <ClipboardCheck size={19} className="text-blue-700 dark:text-blue-300" aria-hidden="true" />
>>>>>>> 0b2bf00e3f4975365a76228b594eab58065b08c9
              <h2 id="medidas-list-title" className="font-bold">
                Medidas registadas
              </h2>
            </div>
            <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
              {loading ? 'A carregar...' : `${medidas.length} resultado(s)`}
            </span>
          </div>

          {loading ? (
            <p role="status" className="p-8 text-center text-sm text-slate-600 dark:text-slate-300">
              A carregar as medidas...
            </p>
          ) : medidas.length === 0 ? (
            <div className="p-10 text-center">
              <p className="font-semibold">Nenhuma medida encontrada.</p>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                Altere os filtros ou aplique uma nova medida a partir de uma ocorrência registada.
              </p>
            </div>
          ) : (
            <>
              <div className="hidden overflow-x-auto md:block">
                <table className="w-full min-w-[820px] text-left text-sm">
                  <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                    <tr>
                      <th className="px-5 py-3">Aluno / Turma</th>
                      <th className="px-4 py-3">Medida</th>
                      <th className="px-4 py-3">Ocorrência</th>
                      <th className="px-4 py-3">Aplicação / Prazo</th>
                      <th className="px-4 py-3">Estado</th>
                      <th className="px-4 py-3 text-right">Acções</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                    {medidas.map((medida) => (
                      <tr key={medida.id_medida} className="align-top">
                        <td className="px-5 py-4">
                          <p className="font-semibold">{medida.aluno_nome}</p>
                          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                            {medida.turma} · Turno {medida.turno}
                          </p>
                        </td>
                        <td className="max-w-xs px-4 py-4">
                          <p className="font-semibold">{medida.designacao}</p>
                          <p className="mt-1 line-clamp-2 text-xs text-slate-600 dark:text-slate-300">
                            {medida.descricao}
                          </p>
                        </td>
                        <td className="px-4 py-4">
                          <p className="font-medium">{medida.ocorrencia_tipo}</p>
                          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                            {new Date(`${medida.data_ocorrencia}T00:00:00`).toLocaleDateString('pt-PT')}
                          </p>
                        </td>
                        <td className="px-4 py-4 text-xs">
                          <p>
                            Aplicada: {new Date(`${medida.data_aplicacao}T00:00:00`).toLocaleDateString('pt-PT')}
                          </p>
                          <p className="mt-1 text-slate-500 dark:text-slate-400">
                            Prazo:{' '}
                            {medida.prazo
                              ? new Date(`${medida.prazo}T00:00:00`).toLocaleDateString('pt-PT')
                              : 'Sem prazo'}
                          </p>
                        </td>
                        <td className="px-4 py-4">
                          <MedidaStatePill state={medida.estado} />
                        </td>
                        <td className="px-4 py-4">
                          <div className="flex justify-end gap-2">
                            {onOpenHistory && (
                              <button
                                type="button"
                                onClick={() => onOpenHistory(medida.id_aluno)}
                                aria-label={`Ver histórico de ${medida.aluno_nome}`}
<<<<<<< HEAD
                                className="inline-flex items-center gap-1.5 rounded-lg border border-purple-300 bg-purple-50 px-3 py-2 text-xs font-semibold text-purple-900 hover:bg-purple-100 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-purple-300 dark:border-purple-800 dark:bg-purple-950/50 dark:text-purple-200"
=======
                                className="inline-flex items-center gap-1.5 rounded-lg border border-blue-300 bg-blue-50 px-3 py-2 text-xs font-semibold text-blue-900 hover:bg-blue-100 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-blue-300 dark:border-blue-800 dark:bg-blue-950/50 dark:text-blue-200"
>>>>>>> 0b2bf00e3f4975365a76228b594eab58065b08c9
                              >
                                <History size={15} aria-hidden="true" />
                                Histórico
                              </button>
                            )}
                            {canManage && (
                              <>
                                <button
                                  type="button"
                                  onClick={() => {
                                    setEditing(medida);
                                    setNotice('');
                                    setError('');
                                  }}
                                  aria-label={`Actualizar medida de ${medida.aluno_nome}`}
<<<<<<< HEAD
                                  className="rounded-lg border border-slate-300 p-2 hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-purple-300 dark:border-slate-600 dark:hover:bg-slate-800"
=======
                                  className="rounded-lg border border-slate-300 p-2 hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-blue-300 dark:border-slate-600 dark:hover:bg-slate-800"
>>>>>>> 0b2bf00e3f4975365a76228b594eab58065b08c9
                                >
                                  <Pencil size={16} aria-hidden="true" />
                                </button>
                                <button
                                  type="button"
                                  onClick={() => void removeMedida(medida)}
                                  aria-label={`Remover medida de ${medida.aluno_nome}`}
                                  className="rounded-lg border border-red-300 p-2 text-red-800 hover:bg-red-50 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-red-200 dark:border-red-800 dark:text-red-300 dark:hover:bg-red-950/40"
                                >
                                  <Trash2 size={16} aria-hidden="true" />
                                </button>
                              </>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <ul className="divide-y divide-slate-100 dark:divide-slate-800 md:hidden">
                {medidas.map((medida) => (
                  <li key={medida.id_medida} className="p-4">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <p className="break-words font-bold">{medida.designacao}</p>
                        <p className="mt-1 text-sm font-medium text-slate-700 dark:text-slate-200">
                          {medida.aluno_nome} · {medida.turma}
                        </p>
                      </div>
                      <MedidaStatePill state={medida.estado} />
                    </div>
                    <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{medida.descricao}</p>
                    <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
                      Ocorrência: {medida.ocorrencia_tipo} · Prazo:{' '}
                      {medida.prazo ? new Date(`${medida.prazo}T00:00:00`).toLocaleDateString('pt-PT') : 'Sem prazo'}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {onOpenHistory && (
                        <button
                          type="button"
                          onClick={() => onOpenHistory(medida.id_aluno)}
<<<<<<< HEAD
                          className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-purple-300 bg-purple-50 px-3 text-sm font-semibold text-purple-900 dark:border-purple-800 dark:bg-purple-950/50 dark:text-purple-200"
=======
                          className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-blue-300 bg-blue-50 px-3 text-sm font-semibold text-blue-900 dark:border-blue-800 dark:bg-blue-950/50 dark:text-blue-200"
>>>>>>> 0b2bf00e3f4975365a76228b594eab58065b08c9
                        >
                          <History size={15} aria-hidden="true" />
                          Histórico
                        </button>
                      )}
                      {canManage && (
                        <>
                          <button
                            type="button"
                            onClick={() => {
                              setEditing(medida);
                              setNotice('');
                              setError('');
                            }}
                            className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-slate-300 px-3 text-sm font-semibold dark:border-slate-600"
                          >
                            <Pencil size={15} aria-hidden="true" />
                            Actualizar
                          </button>
                          <button
                            type="button"
                            onClick={() => void removeMedida(medida)}
                            className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-red-300 px-3 text-sm font-semibold text-red-800 dark:border-red-800 dark:text-red-300"
                          >
                            <Trash2 size={15} aria-hidden="true" />
                            Remover
                          </button>
                        </>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            </>
          )}
        </section>
      </div>

      {(creating || editing) && (
        <MedidaForm
          medida={editing}
          envolvidos={envolvidos}
          onClose={() => {
            setCreating(false);
            setEditing(null);
          }}
          onSave={saveMedida}
        />
      )}
    </main>
  );
}

function MedidaStatePill({ state }: { state: EstadoMedida }) {
  const styles: Record<EstadoMedida, { label: string; cls: string }> = {
    PENDENTE: {
      label: 'Pendente',
      cls: 'bg-amber-100 text-amber-900 dark:bg-amber-950 dark:text-amber-200',
    },
    EM_CURSO: {
      label: 'Em curso',
<<<<<<< HEAD
      cls: 'bg-purple-100 text-purple-900 dark:bg-purple-950 dark:text-purple-200',
=======
      cls: 'bg-blue-100 text-blue-900 dark:bg-blue-950 dark:text-blue-200',
>>>>>>> 0b2bf00e3f4975365a76228b594eab58065b08c9
    },
    CUMPRIDA: {
      label: 'Cumprida',
      cls: 'bg-green-100 text-green-900 dark:bg-green-950 dark:text-green-200',
    },
    INCUMPRIDA: {
      label: 'Incumprida',
      cls: 'bg-red-100 text-red-900 dark:bg-red-950 dark:text-red-200',
    },
  };
  const current = styles[state];
  return <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-bold ${current.cls}`}>{current.label}</span>;
}
