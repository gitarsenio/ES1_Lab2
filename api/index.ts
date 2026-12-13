let cachedApp: ((req: unknown, res: unknown) => unknown) | null = null;

export default async function handler(req: unknown, res: unknown) {
  if (!cachedApp) {
    const { app } = await import('../backend/src/app.js');
    cachedApp = app as unknown as (req: unknown, res: unknown) => unknown;
  }
  return cachedApp(req, res);
}
