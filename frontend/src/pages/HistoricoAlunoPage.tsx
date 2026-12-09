import { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  Calendar,
  ClipboardList,
  Clock,
  MapPin,
  Phone,
  ShieldAlert,
  UserCheck,
  Users,
} from 'lucide-react';
import {
  alunosApi,
  type EstadoMedida,
  type GravidadeOcorrencia,
  type HistoricoAlunoResponse,
  type TipoInterveniente,
} from '../services/alunosApi';

interface HistoricoAlunoPageProps {
  alunoId: number;
  onBack: () => void;
}

const GRAVIDADE_LABEL: Record<GravidadeOcorrencia, string> = {
  BAIXA: 'Baixa',
  MEDIA: 'Média',
  ALTA: 'Alta',
  MUITO_ALTA: 'Muito alta',
};

const GRAVIDADE_BADGE: Record<GravidadeOcorrencia, string> = {
  BAIXA:
    'border-emerald-300 bg-emerald-50 text-emerald-900 dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-200',
  MEDIA:
    'border-amber-300 bg-amber-50 text-amber-900 dark:border-amber-800 dark:bg-amber-950/50 dark:text-amber-200',
  ALTA:
    'border-orange-300 bg-orange-50 text-orange-900 dark:border-orange-800 dark:bg-orange-950/50 dark:text-orange-200',
  MUITO_ALTA:
    'border-red-300 bg-red-50 text-red-900 dark:border-red-800 dark:bg-red-950/50 dark:text-red-200',
};

const MEDIDA_LABEL: Record<EstadoMedida, string> = {
  PENDENTE: 'Pendente',
  EM_CURSO: 'Em curso',
  CUMPRIDA: 'Cumprida',
  INCUMPRIDA: 'Incumprida',
};

const MEDIDA_BADGE: Record<EstadoMedida, string> = {
  PENDENTE:
    'border-amber-300 bg-amber-50 text-amber-900 dark:border-amber-800 dark:bg-amber-950/50 dark:text-amber-200',
  EM_CURSO:
<<<<<<< HEAD
    'border-purple-300 bg-purple-50 text-purple-900 dark:border-purple-800 dark:bg-purple-950/50 dark:text-purple-200',
=======
    'border-blue-300 bg-blue-50 text-blue-900 dark:border-blue-800 dark:bg-blue-950/50 dark:text-blue-200',
>>>>>>> 0b2bf00e3f4975365a76228b594eab58065b08c9
  CUMPRIDA:
    'border-emerald-300 bg-emerald-50 text-emerald-900 dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-200',
  INCUMPRIDA:
    'border-red-300 bg-red-50 text-red-900 dark:border-red-800 dark:bg-red-950/50 dark:text-red-200',
};

const INTERVENIENTE_LABEL: Record<TipoInterveniente, string> = {
  PROFESSOR: 'Professor',
  FUNCIONARIO: 'Funcionário',
  OUTRO: 'Outro',
};

function formatDatePt(isoDate: string | null): string {
  if (!isoDate) return 'Sem prazo';
  const [year, month, day] = isoDate.split('-');
  if (!year || !month || !day) return isoDate;
  return `${day}/${month}/${year}`;
}

export default function HistoricoAlunoPage({ alunoId, onBack }: HistoricoAlunoPageProps) {
  const [data, setData] = useState<HistoricoAlunoResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [gravidadeFilter, setGravidadeFilter] = useState<string>('TODAS');
  const [medidaFilter, setMedidaFilter] = useState<string>('TODAS');

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError('');

    alunosApi
      .history(alunoId)
      .then((response) => {
        if (active) setData(response);
      })
      .catch((reason: unknown) => {
        if (active) {
          setError(
            reason instanceof Error
              ? reason.message
              : 'Não foi possível carregar o histórico individual do aluno.',
          );
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [alunoId]);

  const filteredHistory = useMemo(() => {
    if (!data) return [];
    return data.historico.filter((item) => {
      const matchesGravidade = gravidadeFilter === 'TODAS' || item.gravidade === gravidadeFilter;
      const matchesMedida =
        medidaFilter === 'TODAS' ||
        (medidaFilter === 'SEM_MEDIDAS'
          ? item.medidas.length === 0
          : item.medidas.some((medida) => medida.estado === medidaFilter));
      return matchesGravidade && matchesMedida;
    });
  }, [data, gravidadeFilter, medidaFilter]);

  return (
    <main className="min-h-[calc(100vh-8rem)] bg-slate-100 px-4 py-6 text-slate-950 dark:bg-slate-950 dark:text-slate-100 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
<<<<<<< HEAD
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-purple-800 dark:text-purple-300">
              Histórico individual
=======
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-blue-800 dark:text-blue-300">
              RF10 · Histórico Individual do Aluno
>>>>>>> 0b2bf00e3f4975365a76228b594eab58065b08c9
            </p>
            <h1 className="mt-1 text-2xl font-bold sm:text-3xl">
              {data ? data.aluno.nome : 'Histórico do aluno'}
            </h1>
          </div>

          <button
            type="button"
            onClick={onBack}
<<<<<<< HEAD
            className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 text-sm font-semibold text-slate-800 hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-purple-300 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800"
=======
            className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 text-sm font-semibold text-slate-800 hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-blue-300 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800"
>>>>>>> 0b2bf00e3f4975365a76228b594eab58065b08c9
          >
            <ArrowLeft size={17} aria-hidden="true" />
            Voltar à lista de alunos
          </button>
        </div>

        {loading && (
          <div
            role="status"
            aria-live="polite"
            className="rounded-2xl border border-slate-200 bg-white p-6 text-sm font-medium text-slate-700 shadow-sm dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300"
          >
            A carregar a ficha do aluno, ocorrências, testemunhas e medidas...
          </div>
        )}

        {!loading && error && (
          <div
            role="alert"
            className="flex items-start gap-3 rounded-2xl border border-red-300 bg-red-50 p-4 text-sm text-red-900 dark:border-red-800 dark:bg-red-950/40 dark:text-red-200"
          >
            <AlertCircle size={19} className="mt-0.5 shrink-0" aria-hidden="true" />
            <span>{error}</span>
          </div>
        )}

        {!loading && !error && data && (
          <>
            {/* Ficha do aluno */}
            <section
              aria-label="Dados do aluno"
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900"
            >
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                    Turma e Ano Lectivo
                  </p>
                  <p className="mt-1 font-semibold">
                    {data.aluno.turma_designacao} ({data.aluno.ano_lectivo})
                  </p>
                  <p className="text-xs text-slate-600 dark:text-slate-300">
                    {data.aluno.classe_designacao} · {data.aluno.curso_nome}
                  </p>
                </div>

                <div>
                  <p className="text-xs font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                    Turno e Estado
                  </p>
                  <p className="mt-1 font-medium">{data.aluno.turno_designacao}</p>
                  <span className="mt-1 inline-block rounded-full border border-slate-300 bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-slate-800 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200">
                    {data.aluno.estado}
                  </span>
                </div>

                <div>
                  <p className="text-xs font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                    Nascimento / Sexo
                  </p>
                  <p className="mt-1 text-sm">
                    {formatDatePt(data.aluno.data_nascimento)} ·{' '}
                    {data.aluno.sexo === 'M' ? 'Masculino' : 'Feminino'}
                  </p>
                  {data.aluno.endereco && (
                    <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-300">
                      {data.aluno.endereco}
                    </p>
                  )}
                </div>

                <div>
                  <p className="text-xs font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                    Telefones de Contacto
                  </p>
                  <p className="mt-1 flex items-center gap-1.5 text-sm">
                    <Phone size={15} className="shrink-0 text-slate-500" aria-hidden="true" />
                    <span>
                      {data.aluno.telefones.length > 0
                        ? data.aluno.telefones.join(' · ')
                        : 'Sem contacto registado'}
                    </span>
                  </p>
                </div>
              </div>
            </section>

            {/* Contadores resumo */}
            <section
              aria-label="Resumo disciplinar do aluno"
              className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5"
            >
              <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
                <p className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                  Ocorrências
                </p>
                <p className="mt-1 text-2xl font-bold">{data.resumo.total_ocorrencias}</p>
              </div>
              <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4 dark:border-amber-900/70 dark:bg-amber-950/40">
                <p className="text-xs font-semibold text-amber-900 dark:text-amber-200">
                  Medidas Pendentes
                </p>
                <p className="mt-1 text-2xl font-bold text-amber-900 dark:text-amber-100">
                  {data.resumo.medidas_pendentes}
                </p>
              </div>
<<<<<<< HEAD
              <div className="rounded-2xl border border-purple-200 bg-purple-50 p-4 dark:border-purple-900/70 dark:bg-purple-950/40">
                <p className="text-xs font-semibold text-purple-900 dark:text-purple-200">Em Curso</p>
                <p className="mt-1 text-2xl font-bold text-purple-900 dark:text-purple-100">
=======
              <div className="rounded-2xl border border-blue-200 bg-blue-50 p-4 dark:border-blue-900/70 dark:bg-blue-950/40">
                <p className="text-xs font-semibold text-blue-900 dark:text-blue-200">Em Curso</p>
                <p className="mt-1 text-2xl font-bold text-blue-900 dark:text-blue-100">
>>>>>>> 0b2bf00e3f4975365a76228b594eab58065b08c9
                  {data.resumo.medidas_em_curso}
                </p>
              </div>
              <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-4 dark:border-emerald-900/70 dark:bg-emerald-950/40">
                <p className="text-xs font-semibold text-emerald-900 dark:text-emerald-200">
                  Cumpridas
                </p>
                <p className="mt-1 text-2xl font-bold text-emerald-900 dark:text-emerald-100">
                  {data.resumo.medidas_cumpridas}
                </p>
              </div>
              <div className="rounded-2xl border border-red-200 bg-red-50 p-4 dark:border-red-900/70 dark:bg-red-950/40">
                <p className="text-xs font-semibold text-red-900 dark:text-red-200">Incumpridas</p>
                <p className="mt-1 text-2xl font-bold text-red-900 dark:text-red-100">
                  {data.resumo.medidas_incumpridas}
                </p>
              </div>
            </section>

            {/* Filtros */}
            <section
              aria-label="Filtros do histórico"
              className="grid grid-cols-1 gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:grid-cols-2"
            >
              <div>
                <label
                  htmlFor="filtro-gravidade"
                  className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-slate-600 dark:text-slate-300"
                >
                  Filtrar por gravidade
                </label>
                <select
                  id="filtro-gravidade"
                  value={gravidadeFilter}
                  onChange={(event) => setGravidadeFilter(event.target.value)}
<<<<<<< HEAD
                  className="min-h-11 w-full rounded-xl border border-slate-300 bg-white px-3 text-sm text-slate-950 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-purple-300 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100"
=======
                  className="min-h-11 w-full rounded-xl border border-slate-300 bg-white px-3 text-sm text-slate-950 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-blue-300 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100"
>>>>>>> 0b2bf00e3f4975365a76228b594eab58065b08c9
                >
                  <option value="TODAS">Todas as gravidades</option>
                  <option value="BAIXA">Baixa</option>
                  <option value="MEDIA">Média</option>
                  <option value="ALTA">Alta</option>
                  <option value="MUITO_ALTA">Muito alta</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="filtro-medida"
                  className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-slate-600 dark:text-slate-300"
                >
                  Filtrar por estado da medida
                </label>
                <select
                  id="filtro-medida"
                  value={medidaFilter}
                  onChange={(event) => setMedidaFilter(event.target.value)}
<<<<<<< HEAD
                  className="min-h-11 w-full rounded-xl border border-slate-300 bg-white px-3 text-sm text-slate-950 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-purple-300 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100"
=======
                  className="min-h-11 w-full rounded-xl border border-slate-300 bg-white px-3 text-sm text-slate-950 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-blue-300 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100"
>>>>>>> 0b2bf00e3f4975365a76228b594eab58065b08c9
                >
                  <option value="TODAS">Todos os estados</option>
                  <option value="PENDENTE">Com medida pendente</option>
                  <option value="EM_CURSO">Com medida em curso</option>
                  <option value="CUMPRIDA">Com medida cumprida</option>
                  <option value="INCUMPRIDA">Com medida incumprida</option>
                  <option value="SEM_MEDIDAS">Sem medidas aplicadas</option>
                </select>
              </div>
            </section>

            {/* Linha cronológica */}
            {filteredHistory.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-slate-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300">
                Nenhuma ocorrência registada para este aluno com os filtros seleccionados.
              </div>
            ) : (
              <ol className="space-y-4" aria-label="Linha cronológica de ocorrências">
                {filteredHistory.map((item) => (
                  <li
                    key={item.id_ocorrencia_aluno}
                    className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-200 pb-3 dark:border-slate-800">
                      <div>
                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium text-slate-600 dark:text-slate-300">
                          <span className="inline-flex items-center gap-1">
                            <Calendar size={14} aria-hidden="true" />
                            {formatDatePt(item.data_ocorrencia)}
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <Clock size={14} aria-hidden="true" />
                            {item.hora_ocorrencia}
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <MapPin size={14} aria-hidden="true" />
                            {item.local}
                          </span>
                        </div>
                        <h2 className="mt-1.5 text-lg font-bold">{item.tipo}</h2>
                      </div>

                      <div className="flex flex-wrap gap-2">
                        <span
                          className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-semibold ${GRAVIDADE_BADGE[item.gravidade]}`}
                        >
                          <ShieldAlert size={13} aria-hidden="true" />
                          Gravidade: {GRAVIDADE_LABEL[item.gravidade]}
                        </span>
                        {item.participacao && (
                          <span className="rounded-full border border-slate-300 bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-slate-800 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200">
                            Participação: {item.participacao}
                          </span>
                        )}
                      </div>
                    </div>

                    <p className="mt-3 text-sm leading-6 text-slate-800 dark:text-slate-200">
                      {item.descricao}
                    </p>

                    {item.observacao && (
                      <p className="mt-2.5 rounded-xl bg-slate-50 p-3 text-xs leading-5 text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                        <strong>Observação sobre o aluno:</strong> {item.observacao}
                      </p>
                    )}

                    <p className="mt-2.5 inline-flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
                      <UserCheck size={14} aria-hidden="true" />
                      Registada por: {item.registado_por}
                    </p>

                    {/* Testemunhas */}
                    <div className="mt-4">
                      <h3 className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-slate-600 dark:text-slate-300">
                        <Users size={14} aria-hidden="true" />
                        Testemunhas / Intervenientes ({item.testemunhas.length})
                      </h3>
                      {item.testemunhas.length === 0 ? (
                        <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                          Sem testemunhas associadas.
                        </p>
                      ) : (
                        <ul className="mt-2 space-y-2">
                          {item.testemunhas.map((testemunha) => (
                            <li
                              key={testemunha.id_testemunha}
                              className="rounded-xl bg-slate-50 px-3.5 py-2.5 text-xs text-slate-800 dark:bg-slate-800 dark:text-slate-200"
                            >
                              <span className="font-semibold">{testemunha.nome}</span> ·{' '}
                              {INTERVENIENTE_LABEL[testemunha.tipo_interveniente]}
                              {testemunha.funcao ? ` (${testemunha.funcao})` : ''}
                              {testemunha.contacto ? ` · ${testemunha.contacto}` : ''}
                              {testemunha.depoimento && (
                                <p className="mt-1 text-slate-600 dark:text-slate-300">
                                  {testemunha.depoimento}
                                </p>
                              )}
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>

                    {/* Medidas aplicadas */}
                    <div className="mt-4">
                      <h3 className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-slate-600 dark:text-slate-300">
                        <ClipboardList size={14} aria-hidden="true" />
                        Medidas Aplicadas ({item.medidas.length})
                      </h3>
                      {item.medidas.length === 0 ? (
                        <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                          Nenhuma medida aplicada nesta ocorrência.
                        </p>
                      ) : (
                        <ul className="mt-2 space-y-2">
                          {item.medidas.map((medida) => (
                            <li
                              key={medida.id_medida}
                              className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-sm dark:border-slate-700 dark:bg-slate-800/70"
                            >
                              <div className="flex flex-wrap items-center justify-between gap-2">
                                <span className="font-semibold">{medida.designacao}</span>
                                <span
                                  className={`rounded-full border px-2.5 py-0.5 text-xs font-semibold ${MEDIDA_BADGE[medida.estado]}`}
                                >
                                  {MEDIDA_LABEL[medida.estado]}
                                </span>
                              </div>
                              <p className="mt-1.5 text-xs leading-5 text-slate-700 dark:text-slate-300">
                                {medida.descricao}
                              </p>
                              <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
                                Aplicada em {formatDatePt(medida.data_aplicacao)} · Prazo:{' '}
                                {formatDatePt(medida.prazo)}
                              </p>
                              {medida.observacoes && (
                                <p className="mt-1.5 text-xs text-slate-700 dark:text-slate-300">
                                  <strong>Acompanhamento:</strong> {medida.observacoes}
                                </p>
                              )}
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </li>
                ))}
              </ol>
            )}
          </>
        )}
      </div>
    </main>
  );
}
