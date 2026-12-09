import { useEffect, useState, type FormEvent } from 'react';
import { Pencil, Plus, Trash2, X } from 'lucide-react';
import type { AuthUser } from '../api';
import { Alert, EmptyState, PageHeader, fieldInput, primaryButton, secondaryButton } from '../components/ui';
import { turmasApi, type Turma, type TurmaOpcoes, type TurmaPayload } from '../services/turmasApi';

const emptyForm = (opcoes: TurmaOpcoes | null): TurmaPayload => ({
  turnoId: opcoes?.turnos[0]?.id_turno ?? 0,
  cursoId: opcoes?.cursos[0]?.id_curso ?? 0,
  classeId: opcoes?.classes[0]?.id_classe ?? 0,
  designacao: '',
  anoLectivo: '',
});

function TurmaForm({ turma, opcoes, onClose, onSaved }: {
  turma: Turma | null;
  opcoes: TurmaOpcoes;
  onClose: () => void;
  onSaved: (message: string) => void;
}) {
  const [form, setForm] = useState<TurmaPayload>(() => turma
    ? { turnoId: turma.id_turno, cursoId: turma.id_curso, classeId: turma.id_classe, designacao: turma.designacao, anoLectivo: turma.ano_lectivo }
    : emptyForm(opcoes));
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  function change<K extends keyof TurmaPayload>(key: K, value: TurmaPayload[K]) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaving(true);
    setError('');
    try {
      const result = turma
        ? await turmasApi.update(turma.id_turma, form)
        : await turmasApi.create(form);
      onSaved(result.message);
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : 'Não foi possível guardar a turma.');
      setSaving(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-slate-950/60 sm:items-center sm:p-4" onMouseDown={(event) => { if (event.target === event.currentTarget && !saving) onClose(); }}>
      <section role="dialog" aria-modal="true" aria-labelledby="turma-form-title" className="max-h-[94vh] w-full max-w-lg overflow-y-auto rounded-t-3xl bg-white p-6 shadow-2xl dark:bg-slate-900 sm:rounded-3xl">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-xs font-bold uppercase tracking-wide text-purple-800 dark:text-purple-300">Estrutura escolar</p>
            <h2 id="turma-form-title" className="mt-1 text-xl font-bold">{turma ? 'Editar turma' : 'Nova turma'}</h2>
          </div>
          <button type="button" onClick={onClose} disabled={saving} aria-label="Fechar formulário" className="rounded-lg p-2 hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-purple-300 dark:hover:bg-slate-800">
            <X size={20} aria-hidden="true" />
          </button>
        </div>

        <form onSubmit={submit} className="mt-6 space-y-4">
          <div>
            <label htmlFor="turma-designacao" className="block text-sm font-semibold">Designação</label>
            <input id="turma-designacao" required maxLength={50} value={form.designacao} onChange={(e) => change('designacao', e.target.value)} placeholder="Ex.: IG10-A" className={fieldInput} />
          </div>
          <div>
            <label htmlFor="turma-ano" className="block text-sm font-semibold">Ano lectivo</label>
            <input id="turma-ano" required maxLength={9} value={form.anoLectivo} onChange={(e) => change('anoLectivo', e.target.value)} placeholder="2026/2027" className={fieldInput} />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="turma-turno" className="block text-sm font-semibold">Turno</label>
              <select id="turma-turno" required value={form.turnoId} onChange={(e) => change('turnoId', Number(e.target.value))} className={fieldInput}>
                {opcoes.turnos.map((turno) => <option key={turno.id_turno} value={turno.id_turno}>{turno.designacao}</option>)}
              </select>
            </div>
            <div>
              <label htmlFor="turma-classe" className="block text-sm font-semibold">Classe</label>
              <select id="turma-classe" required value={form.classeId} onChange={(e) => change('classeId', Number(e.target.value))} className={fieldInput}>
                {opcoes.classes.map((classe) => <option key={classe.id_classe} value={classe.id_classe}>{classe.designacao}</option>)}
              </select>
            </div>
          </div>
          <div>
            <label htmlFor="turma-curso" className="block text-sm font-semibold">Curso</label>
            <select id="turma-curso" required value={form.cursoId} onChange={(e) => change('cursoId', Number(e.target.value))} className={fieldInput}>
              {opcoes.cursos.map((curso) => <option key={curso.id_curso} value={curso.id_curso}>{curso.nome}</option>)}
            </select>
          </div>

          {error && <Alert tone="error">{error}</Alert>}

          <div className="flex flex-col-reverse gap-2 border-t border-slate-200 pt-5 dark:border-slate-700 sm:flex-row sm:justify-end">
            <button type="button" onClick={onClose} disabled={saving} className={secondaryButton}>Cancelar</button>
            <button type="submit" disabled={saving || !form.turnoId || !form.cursoId || !form.classeId} className={primaryButton}>
              {saving ? 'A guardar...' : 'Guardar turma'}
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}

export default function TurmasPage({ user }: { user: AuthUser }) {
  const canManage = user.role === 'ADMIN' || user.role === 'COORDENADOR';
  const [turmas, setTurmas] = useState<Turma[]>([]);
  const [opcoes, setOpcoes] = useState<TurmaOpcoes | null>(null);
  const [loading, setLoading] = useState(true);
  const [refresh, setRefresh] = useState(0);
  const [editing, setEditing] = useState<Turma | null>(null);
  const [creating, setCreating] = useState(false);
  const [notice, setNotice] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    setLoading(true);
    turmasApi.list()
      .then((result) => { if (active) setTurmas(result.turmas); })
      .catch((reason: unknown) => { if (active) setError(reason instanceof Error ? reason.message : 'Não foi possível carregar as turmas.'); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [refresh]);

  useEffect(() => {
    if (!canManage) return;
    turmasApi.opcoes()
      .then(setOpcoes)
      .catch((reason: unknown) => { setError(reason instanceof Error ? reason.message : 'Não foi possível carregar as opções.'); });
  }, [canManage]);

  async function removeTurma(turma: Turma) {
    if (!window.confirm(`Confirma a remoção da turma ${turma.designacao}? Esta operação não pode ser desfeita.`)) return;
    setError('');
    setNotice('');
    try {
      const result = await turmasApi.remove(turma.id_turma);
      setNotice(result.message);
      setRefresh((value) => value + 1);
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : 'Não foi possível remover a turma.');
    }
  }

  function onSaved(message: string) {
    setNotice(message);
    setCreating(false);
    setEditing(null);
    setRefresh((value) => value + 1);
  }

  const description = user.role === 'COORDENADOR'
    ? `Turmas do turno ${user.shiftName ?? 'não atribuído'}. Só pode criar, editar e remover turmas deste turno.`
    : user.role === 'DIRECCAO'
      ? 'Consulta das turmas de todos os turnos, em modo de leitura.'
      : 'Turmas de todos os turnos.';

  return (
    <main className="mx-auto max-w-7xl space-y-6 px-4 py-7 sm:px-6 sm:py-9 lg:px-8">
      <PageHeader
        eyebrow="Estrutura escolar"
        title="Turmas"
        description={description}
        actions={canManage && opcoes ? (
          <button type="button" onClick={() => { setCreating(true); setNotice(''); setError(''); }} className={primaryButton}>
            <Plus size={18} aria-hidden="true" />
            Nova turma
          </button>
        ) : undefined}
      />

      {notice && <Alert tone="success">{notice}</Alert>}
      {error && <Alert tone="error">{error}</Alert>}

      <section aria-labelledby="turmas-lista" className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4 dark:border-slate-800">
          <h2 id="turmas-lista" className="font-bold">Turmas registadas</h2>
          <span className="text-xs font-medium text-slate-500 dark:text-slate-400">{loading ? 'A carregar...' : `${turmas.length} turma(s)`}</span>
        </div>

        {loading && turmas.length === 0 ? (
          <p role="status" className="p-8 text-center text-sm text-slate-600 dark:text-slate-300">A carregar as turmas...</p>
        ) : turmas.length === 0 ? (
          <EmptyState title="Não existem turmas registadas." description={canManage ? 'Crie a primeira turma para começar a registar alunos.' : undefined} />
        ) : (
          <>
            <div className="hidden overflow-x-auto md:block">
              <table className="w-full min-w-[720px] text-left text-sm">
                <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                  <tr>
                    <th scope="col" className="px-5 py-3">Turma</th>
                    <th scope="col" className="px-4 py-3">Curso</th>
                    <th scope="col" className="px-4 py-3">Classe</th>
                    <th scope="col" className="px-4 py-3">Turno</th>
                    <th scope="col" className="px-4 py-3 text-right">Alunos</th>
                    {canManage && <th scope="col" className="px-4 py-3 text-right"><span className="sr-only">Acções</span></th>}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {turmas.map((turma) => (
                    <tr key={turma.id_turma}>
                      <td className="px-5 py-4"><p className="font-semibold">{turma.designacao}</p><p className="text-xs text-slate-500 dark:text-slate-400">{turma.ano_lectivo}</p></td>
                      <td className="px-4 py-4">{turma.curso}</td>
                      <td className="px-4 py-4">{turma.classe}</td>
                      <td className="px-4 py-4">{turma.turno}</td>
                      <td className="px-4 py-4 text-right tabular-nums">{turma.total_alunos}</td>
                      {canManage && (
                        <td className="px-4 py-4">
                          <div className="flex justify-end gap-2">
                            <button type="button" onClick={() => { setEditing(turma); setNotice(''); setError(''); }} aria-label={`Editar ${turma.designacao}`} className="rounded-lg border border-slate-300 p-2 hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-purple-300 dark:border-slate-600 dark:hover:bg-slate-800">
                              <Pencil size={16} aria-hidden="true" />
                            </button>
                            <button type="button" onClick={() => void removeTurma(turma)} disabled={turma.total_alunos > 0} title={turma.total_alunos > 0 ? 'Transfira os alunos antes de remover a turma.' : undefined} aria-label={`Remover ${turma.designacao}`} className="rounded-lg border border-red-300 p-2 text-red-800 hover:bg-red-50 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-red-200 disabled:cursor-not-allowed disabled:opacity-40 dark:border-red-800 dark:text-red-300 dark:hover:bg-red-950/40">
                              <Trash2 size={16} aria-hidden="true" />
                            </button>
                          </div>
                        </td>
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <ul className="divide-y divide-slate-100 dark:divide-slate-800 md:hidden">
              {turmas.map((turma) => (
                <li key={turma.id_turma} className="p-4">
                  <p className="font-bold">{turma.designacao} <span className="font-normal text-slate-500">· {turma.ano_lectivo}</span></p>
                  <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{turma.curso} · {turma.classe} · {turma.turno}</p>
                  <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{turma.total_alunos} aluno(s)</p>
                  {canManage && (
                    <div className="mt-3 flex gap-2">
                      <button type="button" onClick={() => { setEditing(turma); setNotice(''); setError(''); }} className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-slate-300 px-3 text-sm font-semibold dark:border-slate-600"><Pencil size={15} aria-hidden="true" />Editar</button>
                      <button type="button" onClick={() => void removeTurma(turma)} disabled={turma.total_alunos > 0} className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-red-300 px-3 text-sm font-semibold text-red-800 disabled:opacity-40 dark:border-red-800 dark:text-red-300"><Trash2 size={15} aria-hidden="true" />Remover</button>
                    </div>
                  )}
                </li>
              ))}
            </ul>
          </>
        )}
      </section>

      {canManage && <p className="text-xs leading-5 text-slate-500 dark:text-slate-400">Uma turma só pode ser removida quando não tem alunos associados.</p>}

      {(creating || editing) && opcoes && (
        <TurmaForm turma={editing} opcoes={opcoes} onClose={() => { setCreating(false); setEditing(null); }} onSaved={onSaved} />
      )}
    </main>
  );
}
