import 'dotenv/config';

function readPort(value: string | undefined, fallback: number, variableName: string): number {
  const parsed = Number(value ?? fallback);
  if (!Number.isInteger(parsed) || parsed < 1 || parsed > 65535) {
    throw new Error(`A variável ${variableName} deve conter uma porta entre 1 e 65535.`);
  }
  return parsed;
}

const jwtSecret = process.env.JWT_SECRET ?? '';
if (jwtSecret.length < 32 || jwtSecret.startsWith('SUBSTITUA')) {
  throw new Error('JWT_SECRET não foi configurado. Gere uma chave com `openssl rand -hex 32` e coloque o resultado em backend/.env.');
}

export const env = {
  nodeEnv: process.env.NODE_ENV ?? 'development',
  isProduction: process.env.NODE_ENV === 'production',
  port: readPort(process.env.PORT, 3000, 'PORT'),
  jwtSecret,
  jwtExpiresIn: '1h' as const,
  database: {
    host: process.env.DB_HOST ?? 'localhost',
    port: readPort(process.env.DB_PORT, 5432, 'DB_PORT'),
    name: process.env.DB_NAME ?? 'caderneta_digital',
    user: process.env.DB_USER ?? 'postgres',
    password: process.env.DB_PASSWORD ?? '',
  },
};
