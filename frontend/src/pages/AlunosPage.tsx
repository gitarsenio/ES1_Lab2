import { useEffect, useRef, useState, type FormEvent } from 'react';
import {
  AlertCircle, CheckCircle2, History, Pencil, Plus, Search, Trash2, Users, X,
} from 'lucide-react';
<<<<<<< HEAD
import type { AuthUser, Student, StudentPayload } from '../api';
import { alunosApi } from '../services/alunosApi';
import { turmasApi, type Turma } from '../services/turmasApi';
=======
import type { AuthUser, SchoolClass, Student, StudentPayload } from '../api';
import { alunosApi } from '../services/alunosApi';
>>>>>>> 0b2bf00e3f4975365a76228b594eab58065b08c9

function emptyPayload(): StudentPayload {
  return { nome: '', sexo: 'M', dataNascimento: '', endereco: '', estado: 'ACTIVO', turmaId: 0, telefones: [] };
}

function StudentForm({ student, classes, onClose, onSave }: {
<<<<<<< HEAD
  student: Student | null; classes: Turma[]; onClose: () => void; onSave: (payload: StudentPayload) => Promise<void>;
=======
  student: Student | null; classes: SchoolClass[]; onClose: () => void; onSave: (payload: StudentPayload) => Promise<void>;
>>>>>>> 0b2bf00e3f4975365a76228b594eab58065b08c9
}) {
  const [form, setForm] = useState<StudentPayload>(() => student ? {
    nome: student.nome, sexo: student.sexo, dataNascimento: student.data_nascimento,
    endereco: student.endereco ?? '', estado: student.estado, turmaId: student.id_turma,
    telefones: student.telefones ?? [],
  } : emptyPayload());
  const [phonesText, setPhonesText] = useState((student?.telefones ?? []).join('\n'));
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const firstInput = useRef<HTMLInputElement>(null);
  const dialogRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null;
    firstInput.current?.focus();
    return () => previouslyFocused?.focus();
  }, []);
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && !saving) { onClose(); return; }
      if (event.key !== 'Tab') return;
      const focusable = dialogRef.current?.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );
      if (!focusable?.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose, saving]);

  function change<K extends keyof StudentPayload>(key: K, value: StudentPayload[K]) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setError(''); setSaving(true);
    const payload = { ...form, telefones: phonesText.split(/\r?\n/).map((phone) => phone.trim()).filter(Boolean) };
    try { await onSave(payload); }
    catch (reason) { setError(reason instanceof Error ? reason.message : 'Não foi possível guardar o aluno.'); setSaving(false); }
  }

<<<<<<< HEAD
  const fieldClass = 'mt-1 min-h-11 w-full rounded-xl border border-slate-300 bg-white px-3 text-sm text-slate-950 outline-none focus-visible:ring-4 focus-visible:ring-purple-200 dark:border-slate-600 dark:bg-slate-800 dark:text-white';
  return <div className="fixed inset-0 z-50 flex items-end justify-center bg-slate-950/60 p-0 sm:items-center sm:p-4" onMouseDown={(event) => { if (event.target === event.currentTarget && !saving) onClose(); }}>
    <section ref={dialogRef} role="dialog" aria-modal="true" aria-labelledby="student-form-title" className="max-h-[94vh] w-full max-w-2xl overflow-y-auto rounded-t-3xl bg-white p-5 shadow-2xl dark:bg-slate-900 sm:rounded-3xl sm:p-7">
      <div className="mb-5 flex items-center justify-between gap-3"><div><p className="text-xs font-bold uppercase tracking-wide text-purple-700 dark:text-purple-300">Registo de aluno</p><h2 id="student-form-title" className="mt-1 text-xl font-bold">{student ? 'Editar aluno' : 'Novo aluno'}</h2></div>
        <button type="button" onClick={onClose} disabled={saving} aria-label="Fechar formulário" className="rounded-lg p-2 hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-purple-300 dark:hover:bg-slate-800"><X size={20} aria-hidden="true" /></button></div>
=======
  const fieldClass = 'mt-1 min-h-11 w-full rounded-xl border border-slate-300 bg-white px-3 text-sm text-slate-950 outline-none focus-visible:ring-4 focus-visible:ring-blue-200 dark:border-slate-600 dark:bg-slate-800 dark:text-white';
  return <div className="fixed inset-0 z-50 flex items-end justify-center bg-slate-950/60 p-0 sm:items-center sm:p-4" onMouseDown={(event) => { if (event.target === event.currentTarget && !saving) onClose(); }}>
    <section ref={dialogRef} role="dialog" aria-modal="true" aria-labelledby="student-form-title" className="max-h-[94vh] w-full max-w-2xl overflow-y-auto rounded-t-3xl bg-white p-5 shadow-2xl dark:bg-slate-900 sm:rounded-3xl sm:p-7">
      <div className="mb-5 flex items-center justify-between gap-3"><div><p className="text-xs font-bold uppercase tracking-wide text-blue-700 dark:text-blue-300">Registo de aluno</p><h2 id="student-form-title" className="mt-1 text-xl font-bold">{student ? 'Editar aluno' : 'Novo aluno'}</h2></div>
        <button type="button" onClick={onClose} disabled={saving} aria-label="Fechar formulário" className="rounded-lg p-2 hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-blue-300 dark:hover:bg-slate-800"><X size={20} aria-hidden="true" /></button></div>
>>>>>>> 0b2bf00e3f4975365a76228b594eab58065b08c9
      <form onSubmit={submit} className="space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="text-sm font-semibold sm:col-span-2">Nome completo
            <input ref={firstInput} className={fieldClass} value={form.nome} onChange={(e) => change('nome', e.target.value)} required maxLength={120} /></label>
          <label className="text-sm font-semibold">Sexo
            <select className={fieldClass} value={form.sexo} onChange={(e) => change('sexo', e.target.value as 'M' | 'F')}><option value="M">Masculino</option><option value="F">Feminino</option></select></label>
          <label className="text-sm font-semibold">Data de nascimento
            <input type="date" className={fieldClass} value={form.dataNascimento} onChange={(e) => change('dataNascimento', e.target.value)} required max={new Date().toISOString().slice(0, 10)} /></label>
          <label className="text-sm font-semibold">Turma
            <select className={fieldClass} value={form.turmaId || ''} onChange={(e) => change('turmaId', Number(e.target.value))} required><option value="" disabled>Seleccione a turma</option>{classes.map((item) => <option key={item.id_turma} value={item.id_turma}>{item.designacao} — {item.turno}</option>)}</select></label>
          <label className="text-sm font-semibold">Estado
            <select className={fieldClass} value={form.estado} onChange={(e) => change('estado', e.target.value as StudentPayload['estado'])}><option value="ACTIVO">Activo</option><option value="INACTIVO">Inactivo</option><option value="TRANSFERIDO">Transferido</option></select></label>
          <label className="text-sm font-semibold sm:col-span-2">Endereço
            <input className={fieldClass} value={form.endereco} onChange={(e) => change('endereco', e.target.value)} maxLength={255} /></label>
          <label className="text-sm font-semibold sm:col-span-2">Telefones <span className="font-normal text-slate-500">(um número por linha; até cinco)</span>
            <textarea className={`${fieldClass} min-h-24 py-3`} value={phonesText} onChange={(e) => setPhonesText(e.target.value)} placeholder={'+244 900 000 001\n+244 900 000 002'} rows={3} /></label>
        </div>
        {error && <p role="alert" className="rounded-xl border border-red-300 bg-red-50 p-3 text-sm text-red-900 dark:border-red-800 dark:bg-red-950/40 dark:text-red-200">{error}</p>}
        <div className="flex flex-col-reverse gap-2 border-t border-slate-200 pt-4 dark:border-slate-700 sm:flex-row sm:justify-end">
          <button type="button" onClick={onClose} disabled={saving} className="min-h-11 rounded-xl border border-slate-300 px-5 text-sm font-semibold hover:bg-slate-50 dark:border-slate-600 dark:hover:bg-slate-800">Cancelar</button>
<<<<<<< HEAD
          <button type="submit" disabled={saving || !form.turmaId} className="min-h-11 rounded-xl bg-purple-800 px-5 text-sm font-bold text-white hover:bg-purple-900 disabled:opacity-60">{saving ? 'A guardar...' : 'Guardar aluno'}</button>
=======
          <button type="submit" disabled={saving || !form.turmaId} className="min-h-11 rounded-xl bg-blue-800 px-5 text-sm font-bold text-white hover:bg-blue-900 disabled:opacity-60">{saving ? 'A guardar...' : 'Guardar aluno'}</button>
>>>>>>> 0b2bf00e3f4975365a76228b594eab58065b08c9
        </div>
      </form>
    </section>
  </div>;
}

export default function AlunosPage({
  user,
  onOpenHistory,
}: {
  user: AuthUser;
  onOpenHistory?: (studentId: number) => void;
}) {
  const [students, setStudents] = useState<Student[]>([]);
<<<<<<< HEAD
  const [classes, setClasses] = useState<Turma[]>([]);
=======
  const [classes, setClasses] = useState<SchoolClass[]>([]);
>>>>>>> 0b2bf00e3f4975365a76228b594eab58065b08c9
  const [search, setSearch] = useState('');
  const [classFilter, setClassFilter] = useState('');
  const [stateFilter, setStateFilter] = useState('TODOS');
  const [loading, setLoading] = useState(true);
  const [refresh, setRefresh] = useState(0);
  const [notice, setNotice] = useState('');
  const [error, setError] = useState('');
  const [editing, setEditing] = useState<Student | null>(null);
  const [creating, setCreating] = useState(false);
  const canManage = user.role === 'ADMIN' || user.role === 'COORDENADOR';
  const showActions = canManage || Boolean(onOpenHistory);

  useEffect(() => {
<<<<<<< HEAD
    turmasApi.list().then((result) => setClasses(result.turmas)).catch((reason) => {
=======
    alunosApi.classes().then((result) => setClasses(result.turmas)).catch((reason) => {
>>>>>>> 0b2bf00e3f4975365a76228b594eab58065b08c9
      setError(reason instanceof Error ? reason.message : 'Não foi possível carregar as turmas.');
    });
  }, []);

  useEffect(() => {
    let active = true;
    setLoading(true); setError('');
    alunosApi.list({ search, turmaId: classFilter, estado: stateFilter })
      .then((result) => { if (active) setStudents(result.alunos); })
      .catch((reason: unknown) => { if (active) setError(reason instanceof Error ? reason.message : 'Não foi possível carregar os alunos.'); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [search, classFilter, stateFilter, refresh]);

  async function saveStudent(payload: StudentPayload) {
    if (editing) {
      const result = await alunosApi.update(editing.id_aluno, payload);
      setNotice(result.message);
    } else {
      const result = await alunosApi.create(payload);
      setNotice(result.message);
    }
    setEditing(null); setCreating(false); setRefresh((value) => value + 1);
  }

  async function removeStudent(student: Student) {
    const accepted = window.confirm(`Confirma a remoção do aluno ${student.nome}? Esta operação não pode ser desfeita.`);
    if (!accepted) return;
    setError(''); setNotice('');
    try {
      const result = await alunosApi.remove(student.id_aluno);
      setNotice(result.message); setRefresh((value) => value + 1);
    } catch (reason) { setError(reason instanceof Error ? reason.message : 'Não foi possível remover o aluno.'); }
  }

  const heading = user.role === 'DIRECCAO' ? 'Consulta de alunos' : 'Gestão de alunos';
  return <main className="min-h-[calc(100vh-4.5rem)] bg-slate-100 text-slate-950 dark:bg-slate-950 dark:text-slate-100">
    <div className="mx-auto max-w-7xl px-4 py-7 sm:px-6 sm:py-9 lg:px-8">
      <nav aria-label="Localização" className="text-sm text-slate-600 dark:text-slate-300">Caderneta Digital <span aria-hidden="true" className="px-2">/</span><span className="font-semibold text-slate-950 dark:text-white">Alunos</span></nav>
      <section className="mt-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
<<<<<<< HEAD
        <div><p className="text-xs font-bold uppercase tracking-[0.16em] text-purple-800 dark:text-purple-300">{user.roleLabel}{user.role === 'COORDENADOR' ? ' · Turno atribuído' : ''}</p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight">{heading}</h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600 dark:text-slate-300">{user.role === 'DIRECCAO' ? 'Consulte a informação dos alunos e o respectivo histórico disciplinar em modo de leitura.' : 'Pesquise, filtre e mantenha os registos dos alunos actualizados.'}</p></div>
        {canManage && <button type="button" onClick={() => { setCreating(true); setNotice(''); setError(''); }} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-purple-800 px-5 text-sm font-bold text-white shadow-sm hover:bg-purple-900 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-purple-300"><Plus size={18} aria-hidden="true" />Adicionar aluno</button>}
=======
        <div><p className="text-xs font-bold uppercase tracking-[0.16em] text-blue-800 dark:text-blue-300">{user.roleLabel}{user.role === 'COORDENADOR' ? ' · Turno atribuído' : ''}</p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight">{heading}</h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600 dark:text-slate-300">{user.role === 'DIRECCAO' ? 'Consulte a informação dos alunos e o respectivo histórico disciplinar em modo de leitura.' : 'Pesquise, filtre e mantenha os registos dos alunos actualizados.'}</p></div>
        {canManage && <button type="button" onClick={() => { setCreating(true); setNotice(''); setError(''); }} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-blue-800 px-5 text-sm font-bold text-white shadow-sm hover:bg-blue-900 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-blue-300"><Plus size={18} aria-hidden="true" />Adicionar aluno</button>}
>>>>>>> 0b2bf00e3f4975365a76228b594eab58065b08c9
      </section>

      <section aria-label="Filtros de alunos" className="mt-7 grid gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:grid-cols-2 lg:grid-cols-[minmax(240px,1fr)_220px_190px]">
        <label className="text-sm font-semibold">Pesquisar por nome ou telefone
<<<<<<< HEAD
          <span className="relative mt-1 block"><Search size={17} aria-hidden="true" className="absolute left-3 top-3.5 text-slate-500" /><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Escreva para pesquisar..." className="min-h-11 w-full rounded-xl border border-slate-300 bg-white pl-10 pr-3 text-sm font-normal outline-none focus-visible:ring-4 focus-visible:ring-purple-200 dark:border-slate-600 dark:bg-slate-800" /></span></label>
        <label className="text-sm font-semibold">Turma
          <select value={classFilter} onChange={(e) => setClassFilter(e.target.value)} className="mt-1 min-h-11 w-full rounded-xl border border-slate-300 bg-white px-3 text-sm font-normal outline-none focus-visible:ring-4 focus-visible:ring-purple-200 dark:border-slate-600 dark:bg-slate-800"><option value="">Todas as turmas</option>{classes.map((item) => <option key={item.id_turma} value={item.id_turma}>{item.designacao}</option>)}</select></label>
        <label className="text-sm font-semibold">Estado
          <select value={stateFilter} onChange={(e) => setStateFilter(e.target.value)} className="mt-1 min-h-11 w-full rounded-xl border border-slate-300 bg-white px-3 text-sm font-normal outline-none focus-visible:ring-4 focus-visible:ring-purple-200 dark:border-slate-600 dark:bg-slate-800"><option value="TODOS">Todos os estados</option><option value="ACTIVO">Activo</option><option value="INACTIVO">Inactivo</option><option value="TRANSFERIDO">Transferido</option></select></label>
=======
          <span className="relative mt-1 block"><Search size={17} aria-hidden="true" className="absolute left-3 top-3.5 text-slate-500" /><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Escreva para pesquisar..." className="min-h-11 w-full rounded-xl border border-slate-300 bg-white pl-10 pr-3 text-sm font-normal outline-none focus-visible:ring-4 focus-visible:ring-blue-200 dark:border-slate-600 dark:bg-slate-800" /></span></label>
        <label className="text-sm font-semibold">Turma
          <select value={classFilter} onChange={(e) => setClassFilter(e.target.value)} className="mt-1 min-h-11 w-full rounded-xl border border-slate-300 bg-white px-3 text-sm font-normal outline-none focus-visible:ring-4 focus-visible:ring-blue-200 dark:border-slate-600 dark:bg-slate-800"><option value="">Todas as turmas</option>{classes.map((item) => <option key={item.id_turma} value={item.id_turma}>{item.designacao}</option>)}</select></label>
        <label className="text-sm font-semibold">Estado
          <select value={stateFilter} onChange={(e) => setStateFilter(e.target.value)} className="mt-1 min-h-11 w-full rounded-xl border border-slate-300 bg-white px-3 text-sm font-normal outline-none focus-visible:ring-4 focus-visible:ring-blue-200 dark:border-slate-600 dark:bg-slate-800"><option value="TODOS">Todos os estados</option><option value="ACTIVO">Activo</option><option value="INACTIVO">Inactivo</option><option value="TRANSFERIDO">Transferido</option></select></label>
>>>>>>> 0b2bf00e3f4975365a76228b594eab58065b08c9
      </section>

      {notice && <p role="status" className="mt-4 flex items-center gap-2 rounded-xl border border-green-300 bg-green-50 p-3 text-sm text-green-900 dark:border-green-800 dark:bg-green-950/30 dark:text-green-200"><CheckCircle2 size={18} aria-hidden="true" />{notice}</p>}
      {error && <div role="alert" className="mt-4 flex items-center gap-2 rounded-xl border border-red-300 bg-red-50 p-3 text-sm text-red-900 dark:border-red-800 dark:bg-red-950/30 dark:text-red-200"><AlertCircle size={18} aria-hidden="true" />{error}</div>}

      <section className="mt-5 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900" aria-labelledby="students-list-title">
<<<<<<< HEAD
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 px-4 py-4 dark:border-slate-800 sm:px-5"><div className="flex items-center gap-2"><Users size={19} className="text-purple-700 dark:text-purple-300" aria-hidden="true" /><h2 id="students-list-title" className="font-bold">Alunos registados</h2></div><span className="text-xs font-medium text-slate-500 dark:text-slate-400">{loading ? 'A carregar...' : `${students.length} resultado(s)`}</span></div>
        {loading ? <p role="status" className="p-8 text-center text-sm text-slate-600 dark:text-slate-300">A carregar os alunos...</p> : students.length === 0 ? <div className="p-10 text-center"><p className="font-semibold">Nenhum aluno encontrado.</p><p className="mt-1 text-sm text-slate-600 dark:text-slate-300">Altere os termos de pesquisa ou os filtros.</p></div> : <>
          <div className="hidden overflow-x-auto md:block"><table className="w-full min-w-[760px] text-left text-sm"><thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-600 dark:bg-slate-800 dark:text-slate-300"><tr><th className="px-5 py-3">Nome</th><th className="px-4 py-3">Turma</th><th className="px-4 py-3">Telefone(s)</th><th className="px-4 py-3">Estado</th>{showActions && <th className="px-4 py-3 text-right">Acções</th>}</tr></thead><tbody className="divide-y divide-slate-100 dark:divide-slate-800">{students.map((student) => <tr key={student.id_aluno} className="align-top"><td className="px-5 py-4"><p className="font-semibold">{student.nome}</p><p className="mt-1 text-xs text-slate-500 dark:text-slate-400">Nascimento: {new Date(`${student.data_nascimento}T00:00:00`).toLocaleDateString('pt-PT')}</p></td><td className="px-4 py-4">{student.turma}<p className="mt-1 text-xs text-slate-500 dark:text-slate-400">Turno {student.turno}</p></td><td className="max-w-48 px-4 py-4">{student.telefones.length ? student.telefones.map((phone) => <p key={phone}>{phone}</p>) : <span className="text-slate-500">—</span>}</td><td className="px-4 py-4"><StatePill state={student.estado} /></td>{showActions && <td className="px-4 py-4"><div className="flex justify-end gap-2">{onOpenHistory && <button type="button" onClick={() => onOpenHistory(student.id_aluno)} aria-label={`Ver histórico de ${student.nome}`} className="inline-flex items-center gap-1.5 rounded-lg border border-purple-300 bg-purple-50 px-3 py-2 text-xs font-semibold text-purple-900 hover:bg-purple-100 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-purple-300 dark:border-purple-800 dark:bg-purple-950/50 dark:text-purple-200 dark:hover:bg-purple-900/60"><History size={15} aria-hidden="true" />Histórico</button>}{canManage && <><button type="button" onClick={() => { setEditing(student); setNotice(''); setError(''); }} aria-label={`Editar ${student.nome}`} className="rounded-lg border border-slate-300 p-2 hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-purple-300 dark:border-slate-600 dark:hover:bg-slate-800"><Pencil size={16} aria-hidden="true" /></button><button type="button" onClick={() => void removeStudent(student)} aria-label={`Remover ${student.nome}`} className="rounded-lg border border-red-300 p-2 text-red-800 hover:bg-red-50 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-red-200 dark:border-red-800 dark:text-red-300 dark:hover:bg-red-950/40"><Trash2 size={16} aria-hidden="true" /></button></>}</div></td>}</tr>)}</tbody></table></div>
          <ul className="divide-y divide-slate-100 dark:divide-slate-800 md:hidden">{students.map((student) => <li key={student.id_aluno} className="p-4"><div className="flex items-start justify-between gap-3"><div className="min-w-0"><p className="break-words font-bold">{student.nome}</p><p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{student.turma} · {student.turno}</p></div><StatePill state={student.estado} /></div><p className="mt-3 text-xs font-semibold uppercase tracking-wide text-slate-500">Telefone(s)</p><div className="mt-1 space-y-1 text-sm">{student.telefones.length ? student.telefones.map((phone) => <p key={phone}>{phone}</p>) : <p>—</p>}</div><p className="mt-2 text-xs text-slate-500 dark:text-slate-400">Nascimento: {new Date(`${student.data_nascimento}T00:00:00`).toLocaleDateString('pt-PT')}</p>{showActions && <div className="mt-3 flex flex-wrap gap-2">{onOpenHistory && <button type="button" onClick={() => onOpenHistory(student.id_aluno)} className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-purple-300 bg-purple-50 px-3 text-sm font-semibold text-purple-900 hover:bg-purple-100 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-purple-300 dark:border-purple-800 dark:bg-purple-950/50 dark:text-purple-200"><History size={15} aria-hidden="true" />Histórico</button>}{canManage && <><button type="button" onClick={() => { setEditing(student); setNotice(''); setError(''); }} className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-slate-300 px-3 text-sm font-semibold dark:border-slate-600"><Pencil size={15} aria-hidden="true" />Editar</button><button type="button" onClick={() => void removeStudent(student)} className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-red-300 px-3 text-sm font-semibold text-red-800 dark:border-red-800 dark:text-red-300"><Trash2 size={15} aria-hidden="true" />Remover</button></>}</div>}</li>)}</ul>
=======
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 px-4 py-4 dark:border-slate-800 sm:px-5"><div className="flex items-center gap-2"><Users size={19} className="text-blue-700 dark:text-blue-300" aria-hidden="true" /><h2 id="students-list-title" className="font-bold">Alunos registados</h2></div><span className="text-xs font-medium text-slate-500 dark:text-slate-400">{loading ? 'A carregar...' : `${students.length} resultado(s)`}</span></div>
        {loading ? <p role="status" className="p-8 text-center text-sm text-slate-600 dark:text-slate-300">A carregar os alunos...</p> : students.length === 0 ? <div className="p-10 text-center"><p className="font-semibold">Nenhum aluno encontrado.</p><p className="mt-1 text-sm text-slate-600 dark:text-slate-300">Altere os termos de pesquisa ou os filtros.</p></div> : <>
          <div className="hidden overflow-x-auto md:block"><table className="w-full min-w-[760px] text-left text-sm"><thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-600 dark:bg-slate-800 dark:text-slate-300"><tr><th className="px-5 py-3">Nome</th><th className="px-4 py-3">Turma</th><th className="px-4 py-3">Telefone(s)</th><th className="px-4 py-3">Estado</th>{showActions && <th className="px-4 py-3 text-right">Acções</th>}</tr></thead><tbody className="divide-y divide-slate-100 dark:divide-slate-800">{students.map((student) => <tr key={student.id_aluno} className="align-top"><td className="px-5 py-4"><p className="font-semibold">{student.nome}</p><p className="mt-1 text-xs text-slate-500 dark:text-slate-400">Nascimento: {new Date(`${student.data_nascimento}T00:00:00`).toLocaleDateString('pt-PT')}</p></td><td className="px-4 py-4">{student.turma}<p className="mt-1 text-xs text-slate-500 dark:text-slate-400">Turno {student.turno}</p></td><td className="max-w-48 px-4 py-4">{student.telefones.length ? student.telefones.map((phone) => <p key={phone}>{phone}</p>) : <span className="text-slate-500">—</span>}</td><td className="px-4 py-4"><StatePill state={student.estado} /></td>{showActions && <td className="px-4 py-4"><div className="flex justify-end gap-2">{onOpenHistory && <button type="button" onClick={() => onOpenHistory(student.id_aluno)} aria-label={`Ver histórico de ${student.nome}`} className="inline-flex items-center gap-1.5 rounded-lg border border-blue-300 bg-blue-50 px-3 py-2 text-xs font-semibold text-blue-900 hover:bg-blue-100 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-blue-300 dark:border-blue-800 dark:bg-blue-950/50 dark:text-blue-200 dark:hover:bg-blue-900/60"><History size={15} aria-hidden="true" />Histórico</button>}{canManage && <><button type="button" onClick={() => { setEditing(student); setNotice(''); setError(''); }} aria-label={`Editar ${student.nome}`} className="rounded-lg border border-slate-300 p-2 hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-blue-300 dark:border-slate-600 dark:hover:bg-slate-800"><Pencil size={16} aria-hidden="true" /></button><button type="button" onClick={() => void removeStudent(student)} aria-label={`Remover ${student.nome}`} className="rounded-lg border border-red-300 p-2 text-red-800 hover:bg-red-50 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-red-200 dark:border-red-800 dark:text-red-300 dark:hover:bg-red-950/40"><Trash2 size={16} aria-hidden="true" /></button></>}</div></td>}</tr>)}</tbody></table></div>
          <ul className="divide-y divide-slate-100 dark:divide-slate-800 md:hidden">{students.map((student) => <li key={student.id_aluno} className="p-4"><div className="flex items-start justify-between gap-3"><div className="min-w-0"><p className="break-words font-bold">{student.nome}</p><p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{student.turma} · {student.turno}</p></div><StatePill state={student.estado} /></div><p className="mt-3 text-xs font-semibold uppercase tracking-wide text-slate-500">Telefone(s)</p><div className="mt-1 space-y-1 text-sm">{student.telefones.length ? student.telefones.map((phone) => <p key={phone}>{phone}</p>) : <p>—</p>}</div><p className="mt-2 text-xs text-slate-500 dark:text-slate-400">Nascimento: {new Date(`${student.data_nascimento}T00:00:00`).toLocaleDateString('pt-PT')}</p>{showActions && <div className="mt-3 flex flex-wrap gap-2">{onOpenHistory && <button type="button" onClick={() => onOpenHistory(student.id_aluno)} className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-blue-300 bg-blue-50 px-3 text-sm font-semibold text-blue-900 hover:bg-blue-100 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-blue-300 dark:border-blue-800 dark:bg-blue-950/50 dark:text-blue-200"><History size={15} aria-hidden="true" />Histórico</button>}{canManage && <><button type="button" onClick={() => { setEditing(student); setNotice(''); setError(''); }} className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-slate-300 px-3 text-sm font-semibold dark:border-slate-600"><Pencil size={15} aria-hidden="true" />Editar</button><button type="button" onClick={() => void removeStudent(student)} className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-red-300 px-3 text-sm font-semibold text-red-800 dark:border-red-800 dark:text-red-300"><Trash2 size={15} aria-hidden="true" />Remover</button></>}</div>}</li>)}</ul>
>>>>>>> 0b2bf00e3f4975365a76228b594eab58065b08c9
        </>}
      </section>
      <p className="mt-5 text-xs leading-5 text-slate-500 dark:text-slate-400">{user.role === 'COORDENADOR' ? 'A listagem e as operações são limitadas pelo servidor às turmas do seu turno.' : user.role === 'DIRECCAO' ? 'O perfil Direcção possui acesso exclusivamente de consulta. As operações de escrita também são bloqueadas na API.' : 'O perfil Administrador pode consultar e gerir alunos de todos os turnos.'}</p>
    </div>
    {(creating || editing) && <StudentForm student={editing} classes={classes} onClose={() => { setCreating(false); setEditing(null); }} onSave={saveStudent} />}
  </main>;
}

function StatePill({ state }: { state: Student['estado'] }) {
  const style = state === 'ACTIVO' ? 'bg-green-100 text-green-900 dark:bg-green-950 dark:text-green-200' : state === 'INACTIVO' ? 'bg-slate-200 text-slate-800 dark:bg-slate-700 dark:text-slate-200' : 'bg-amber-100 text-amber-900 dark:bg-amber-950 dark:text-amber-200';
  return <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-bold ${style}`}>{state === 'ACTIVO' ? 'Activo' : state === 'INACTIVO' ? 'Inactivo' : 'Transferido'}</span>;
}
