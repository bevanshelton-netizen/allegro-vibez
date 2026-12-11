# ALLEGRO-VIBEZ — IZAKHONO-owned runtime

This is a portable, self-hosted production target for the canonical ALLEGRO-VIBEZ container. It keeps the app independently deployable and makes the hosting layer replaceable.

## Components
- ALLEGRO static application container on internal port 8080.
- Caddy edge proxy on ports 80/443 with automatic HTTPS certificates.
- Persistent Caddy certificate/config volumes.
- Health-gated startup and a repeatable deployment script.

## Host prerequisites
- Ubuntu 24.04 LTS (or compatible Linux), Docker Engine and Docker Compose plugin.
- A public IPv4 address and inbound TCP 80/443 (UDP 443 optional for HTTP/3).
- DNS A record for the chosen domain pointing to the host.
- No other service may occupy ports 80/443.

## Configure
1. Copy this repository to the host and check out the approved release commit.
2. Copy `.env.example` to `.env` in this directory.
3. Set `ALLEGRO_DOMAIN` and a monitored `ACME_EMAIL`. Keep `.env` private.
4. Ensure DNS points to this host and firewall allows 80/443.
5. Run `sh infra/owned-runtime/deploy.sh` from the repository root.

Caddy obtains and renews HTTPS certificates automatically. The deployment script builds the application locally; no Vercel or Netlify runtime is required.

## Release verification
- `docker compose ... ps` shows both services healthy.
- `curl -fsS https://YOUR_DOMAIN/healthz` returns HTTP 200.
- Confirm the homepage, registration entry point and all advertised customer journeys on the public domain.
- Verify TLS certificate, canonical redirects and DNS from an external network.
- Only then record the commit SHA as the live production release.

## Rollback
Check out the previous approved Git commit and rerun the deployment script. Docker rebuilds the prior application image while the persistent Caddy volumes remain intact.

## Security
- Never commit API tokens, SSH private keys, passwords or production `.env` files.
- Restrict SSH to trusted administrators and enable unattended security updates.
- Keep application containers unprivileged; do not grant the deployment agent passwordless sudo by default.
- Back up host configuration and persistent volumes before major releases.
