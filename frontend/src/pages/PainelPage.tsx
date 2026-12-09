import { useEffect, useState } from 'react';
import type { AuthUser } from '../api';
import { EmptyState, Panel, PageHeader, Alert, secondaryButton } from '../components/ui';
import { painelApi, type PainelResumo } from '../services/painelApi';
import type { AppSection } from '../components/AppShell';
import { daysLabel, formatDatePt } from '../utils/format';
import type { EstadoMedida, GravidadeOcorrencia } from '../services/alunosApi';

const ESTADO_LABEL: Record<EstadoMedida, string> = {
  PENDENTE: 'Pendente',
  EM_CURSO: 'Em curso',
  CUMPRIDA: 'Cumprida',
  INCUMPRIDA: 'Incumprida',
};

const GRAVIDADE_LABEL: Record<GravidadeOcorrencia, string> = {
  BAIXA: 'Baixa',
  MEDIA: 'Média',
  ALTA: 'Alta',
  MUITO_ALTA: 'Muito alta',
};

function StatCard({ label, value, detail }: { label: string; value: number; detail?: string }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <p className="text-sm font-semibold text-slate-600 dark:text-slate-300">{label}</p>
      <p className="mt-2 text-3xl font-bold tabular-nums">{value}</p>
      {detail && <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{detail}</p>}
    </div>
  );
}

export default function PainelPage({ user, onNavigate }: {
  user: AuthUser;
  onNavigate: (section: AppSection) => void;
}) {
  const [data, setData] = useState<PainelResumo | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError('');
    painelApi.resumo()
      .then((result) => { if (active) setData(result); })
      .catch((reason: unknown) => {
        if (active) setError(reason instanceof Error ? reason.message : 'Não foi possível carregar o painel.');
      })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, []);

  const contexto = user.role === 'COORDENADOR'
    ? `Turno ${user.shiftName ?? 'não atribuído'}`
    : user.role === 'DIRECCAO' ? 'Consulta' : 'Todos os turnos';

  return (
    <main className="mx-auto max-w-7xl space-y-7 px-4 py-7 sm:px-6 sm:py-9 lg:px-8">
      <PageHeader
        eyebrow={`${user.roleLabel} · ${contexto}`}
        title="Painel"
        description={user.role === 'DIRECCAO'
          ? 'Indicadores de alunos, ocorrências e medidas, em modo de consulta.'
          : 'Situação actual dos alunos, ocorrências e medidas aplicadas.'}
      />

      {error && <Alert tone="error">{error}</Alert>}
      {loading && <p role="status" className="text-sm text-slate-600 dark:text-slate-300">A carregar os indicadores...</p>}

      {data && (
        <>
          <section aria-label="Indicadores" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <StatCard label="Alunos activos" value={data.totais.alunosActivos} />
            <StatCard label="Turmas" value={data.totais.turmas} />
            <StatCard label="Ocorrências (30 dias)" value={data.totais.ocorrenciasUltimos30Dias} />
            <StatCard
              label="Medidas em acompanhamento"
              value={data.medidasPorEstado.PENDENTE + data.medidasPorEstado.EM_CURSO}
              detail={`${data.medidasPorEstado.INCUMPRIDA} incumpridas · ${data.medidasPorEstado.CUMPRIDA} cumpridas`}
            />
          </section>

          <div className="grid gap-6 xl:grid-cols-[1.4fr_1fr]">
            <Panel title="Medidas com prazo próximo" id="medidas-prazo" action={
              <button type="button" onClick={() => onNavigate('medidas')} className={`${secondaryButton} min-h-9 px-3 text-xs`}>Ver medidas</button>
            }>
              {data.medidasAVencer.length === 0 ? (
                <EmptyState title="Sem medidas vencidas" description={`Nenhuma medida em acompanhamento vence nos próximos ${data.diasAvisoPrazo} dias.`} />
              ) : (
                <ul className="divide-y divide-slate-100 dark:divide-slate-800">
                  {data.medidasAVencer.map((medida) => (
                    <li key={medida.id_medida} className="flex flex-wrap items-center justify-between gap-3 px-5 py-4">
                      <div className="min-w-0">
                        <p className="font-semibold">{medida.designacao}</p>
                        <p className="text-sm text-slate-600 dark:text-slate-300">{medida.aluno_nome} · {medida.turma}</p>
                      </div>
                      <div className="text-right text-sm">
                        <p className={medida.dias_restantes < 0 ? 'font-bold text-red-700 dark:text-red-300' : 'font-semibold'}>
                          {daysLabel(medida.dias_restantes)}
                        </p>
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                          Prazo {formatDatePt(medida.prazo)} · {ESTADO_LABEL[medida.estado]}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </Panel>

            <Panel title="Ocorrências recentes" id="ocorrencias-recentes" action={
              <button type="button" onClick={() => onNavigate('ocorrencias')} className={`${secondaryButton} min-h-9 px-3 text-xs`}>Ver ocorrências</button>
            }>
              {data.ultimasOcorrencias.length === 0 ? (
                <EmptyState title="Ainda não há ocorrências registadas." />
              ) : (
                <ul className="divide-y divide-slate-100 dark:divide-slate-800">
                  {data.ultimasOcorrencias.map((ocorrencia) => (
                    <li key={ocorrencia.id_ocorrencia} className="px-5 py-4">
                      <p className="font-semibold">{ocorrencia.tipo}</p>
                      <p className="mt-0.5 text-sm text-slate-600 dark:text-slate-300">{ocorrencia.local}</p>
                      <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                        {formatDatePt(ocorrencia.data_ocorrencia)} às {ocorrencia.hora_ocorrencia} · {ocorrencia.total_alunos} aluno(s) · Gravidade {GRAVIDADE_LABEL[ocorrencia.gravidade].toLowerCase()}
                      </p>
                    </li>
                  ))}
                </ul>
              )}
            </Panel>
          </div>
        </>
      )}
    </main>
  );
}
