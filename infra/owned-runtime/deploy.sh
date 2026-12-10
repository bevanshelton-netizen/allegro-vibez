#!/usr/bin/env sh
set -eu
cd "$(dirname "$0")/../.."
if [ ! -f infra/owned-runtime/.env ]; then
  echo "Missing infra/owned-runtime/.env. Copy .env.example and set the real operations email/domain." >&2
  exit 1
fi
docker compose --env-file infra/owned-runtime/.env -f infra/owned-runtime/compose.yaml config >/dev/null
docker compose --env-file infra/owned-runtime/.env -f infra/owned-runtime/compose.yaml up -d --build
echo "Waiting for the application health endpoint..."
i=0
until docker compose --env-file infra/owned-runtime/.env -f infra/owned-runtime/compose.yaml exec -T allegro wget -qO- http://127.0.0.1:8080/healthz >/dev/null 2>&1; do
  i=$((i + 1))
  if [ "$i" -ge 30 ]; then
    docker compose --env-file infra/owned-runtime/.env -f infra/owned-runtime/compose.yaml ps
    echo "Application health check failed." >&2
    exit 1
  fi
  sleep 2
done
echo "Application container is healthy. Verify public HTTPS and DNS before declaring production live."
