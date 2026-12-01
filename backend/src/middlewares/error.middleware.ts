import type { ErrorRequestHandler } from 'express';

<<<<<<< HEAD
export const errorHandler: ErrorRequestHandler = (error, _request, response, _next) => {
  console.error('Erro não tratado na aplicação:', error);

  response.status(500).json({
    message: 'Ocorreu um erro interno no servidor.',
  });
=======
function getErrorCode(error: unknown): string | undefined {
  if (typeof error === 'object' && error !== null && 'code' in error) {
    const code = (error as { code?: unknown }).code;
    return typeof code === 'string' ? code : undefined;
  }
  return undefined;
}

export const errorHandler: ErrorRequestHandler = (error: unknown, _request, response, _next) => {
  const code = getErrorCode(error);
  const status = typeof error === 'object' && error !== null && 'status' in error
    ? Number((error as { status?: unknown }).status)
    : undefined;

  if (code === '28P01' || code === 'ECONNREFUSED' || code === '3D000') {
    response.status(503).json({
      message: 'Não foi possível ligar à base de dados. Confirme se o PostgreSQL está activo e se DB_HOST, DB_PORT, DB_NAME, DB_USER e DB_PASSWORD estão correctos no ficheiro .env.',
    });
    return;
  }
  if (code === '42P01' || code === '42703') {
    response.status(503).json({
      message: 'A estrutura da base de dados está incompleta. Execute os scripts SQL originais da pasta database, pela ordem indicada no README.',
    });
    return;
  }
  if (code === '23505') {
    response.status(409).json({ message: 'Já existe um registo com esses dados.' });
    return;
  }
  if (code === '23503' || code === '23514' || code === '22P02') {
    response.status(400).json({ message: 'Os dados enviados não são válidos para a estrutura da base de dados.' });
    return;
  }
  if (status === 400 || (error instanceof SyntaxError && 'body' in error)) {
    response.status(400).json({ message: 'O pedido contém dados inválidos. Verifique o formato enviado.' });
    return;
  }

  console.error('Erro interno:', error instanceof Error ? error.message : 'Erro desconhecido');
  response.status(500).json({ message: 'Ocorreu um erro interno. Tente novamente; se o problema continuar, consulte o terminal do servidor.' });
>>>>>>> 5224278 (feat(sprint-2): concluir RF01, testes e documentação da sprint 2)
};
