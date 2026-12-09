#!/usr/bin/env bash
set -euo pipefail
ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

if ! command -v node >/dev/null 2>&1 || ! command -v npm >/dev/null 2>&1; then
  echo "Instale Node.js 22+ e npm antes de continuar." >&2
  exit 1
fi

if [[ ! -f "$ROOT/backend/.env" ]]; then
  echo "Falta backend/.env. Crie-o com PORT=3000, DB_HOST, DB_PORT=5432, DB_NAME=caderneta_digital, DB_USER, DB_PASSWORD e JWT_SECRET (mínimo 32 caracteres; pode gerar com: openssl rand -hex 32)." >&2
  exit 1
fi

for folder in backend frontend; do
  if [[ ! -d "$ROOT/$folder/node_modules" ]]; then
    echo "A instalar dependências de $folder..."
    (cd "$ROOT/$folder" && npm ci)
  fi
done

cleanup() {
  [[ -n "${BACKEND_PID:-}" ]] && kill "$BACKEND_PID" 2>/dev/null || true
  [[ -n "${FRONTEND_PID:-}" ]] && kill "$FRONTEND_PID" 2>/dev/null || true
}
trap cleanup EXIT INT TERM
(cd "$ROOT/backend" && npm run dev) & BACKEND_PID=$!
sleep 2
(cd "$ROOT/frontend" && npm run dev) & FRONTEND_PID=$!
echo "Frontend: http://localhost:5173"
echo "API:      http://localhost:3000/api/health"
wait
