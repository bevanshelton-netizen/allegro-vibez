# ALLEGRO-VIBEZ — Music Super App Build Plan

## Product
African-born, global artist-prosperity platform: “More Than Music. A Movement. Own your sound. Build your legacy.” Integrate original streaming, short-form video, live experiences, community and creator monetisation into one platform.

## Revenue model
The active IZAKHONO WebStart `direct-fan-90-10` rule already defines creator_bps=9000 and platform_bps=1000. Taxes, refunds and payment processing are itemised as pass-throughs. Rights-holder and contributor splits are applied inside the creator pool using verified agreements. Do not confuse direct-fan transactions with third-party DSP receipts. A separate active `streaming-rights-floor` rule specifies a 70% music-rights pool floor and says recording/publishing allocations must be published before paid streaming activation. Resolve its relationship to the 90/10 policy before paid streaming launch.

## Existing infrastructure
The existing database includes artist profiles, releases, tracks, play events, listening history, playlists, follows, royalty transactions/splits/ledger, creator wallets, payout methods/requests, distribution jobs and broadcast/radio catalogues. RLS protects private creator records; the play-events table explicitly denies direct client writes. Keep revenue and play accounting server-side.

## Modules
1. Music: catalogue, search, track pages, playlists, follows, queue, history and discovery.
2. Shorts: vertical video feed, uploads, editing, captions, rights metadata, moderation and creator attribution.
3. Live: livestreams, live audio, ticketed events, paid replays and fan experiences.
4. Creator OS: release intake, masters, artwork, metadata, contributors, splits, licensing and distribution.
5. Creator economy: tips, direct downloads, memberships, merchandise, licensing, bookings and tickets.
6. Wallet: pending/available/paid balances, statements, payment methods, payout requests, reversals and audit trail.
7. Community: artist pages, comments, follows, playlists, messages and moderation.

## Phased delivery
- Phase 1: unified app shell, navigation, 90/10 calculator and account/wallet connection (this branch).
- Phase 2: verified public music catalogue and secure server-side play-event ingestion; verify storage rights and media delivery.
- Phase 3: creator upload and short-video pipeline, transcoding, moderation, CDN and bandwidth controls.
- Phase 4: live broadcast, ticket checkout and replay delivery.
- Phase 5: payment orchestration, webhook reconciliation, immutable ledger, contributor splits, pass-throughs and compliant payouts.
- Phase 6: analytics, discovery ranking, subscriptions, international territories and multilingual editions.

## Release gates
No paid public streaming until the 70% music-rights-floor and 90/10 platform policy are reconciled in creator contracts and rights accounting. No client-written play counts or earnings. No payout without cleared funds, authorised payout method, required verification and reconciled ledger. No public deployment until security, RLS, media, payments and rollback are verified.
