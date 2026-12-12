# ALLEGRO-VIBEZ — Music Super App Build Plan

## Product
African-born, global artist-prosperity platform: “More Than Music. A Movement. Own your sound. Build your legacy.” Integrate original streaming, short-form video, live experiences, community and creator monetisation into one platform.

## Revenue model
**Platform-wide product policy:** across eligible ALLEGRO-VIBEZ monetised transactions, 90% of distributable proceeds is allocated to the creator/rightsholder pool and 10% to ALLEGRO-VIBEZ. The active IZAKHONO WebStart `direct-fan-90-10` rule already implements 9,000 creator basis points and 1,000 platform basis points for tips, direct digital sales and eligible creator services. Extend the same policy to eligible streaming, advertising, memberships, tickets, downloads and other monetised products, each with an explicitly defined distributable base. Taxes, refunds and payment-processing costs are itemised as pass-throughs before the split. Rights-holder and contributor shares are then allocated from the 90% creator pool under verified agreements.

The active `streaming-rights-floor` rule specifies a 7,000-basis-point minimum music-rights pool for eligible net music revenue. This is a rights-pool floor, not a platform fee or a competing 70/30 platform split. A 90% creator/rightsholder allocation meets that floor, provided recording and publishing allocations are documented and the underlying agreements are honoured. Preserve this rule as a minimum safeguard; do not reduce the 90% creator pool to 70%. Before activating paid streaming, define the net revenue waterfall, source-level pass-throughs, advertising allocation, third-party DSP treatment, contributor splits and statement presentation in contracts and ledger logic.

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
- Phase 2: public catalogue and track search are connected to the existing `allegro-music-api` edge function. The current catalogue query returns one published, rights-confirmed, streaming-enabled demo record. Its `audio_kind=generated_demo` and no playable asset is attached, so playback remains gated. Next: attach real licensed audio and verify signed streaming, then implement abuse-resistant server-side play-event ingestion.
- Phase 3: creator upload and short-video pipeline, transcoding, moderation, CDN and bandwidth controls.
- Phase 4: live broadcast, ticket checkout and replay delivery.
- Phase 5: payment orchestration, webhook reconciliation, immutable ledger, contributor splits, pass-throughs and compliant payouts.
- Phase 6: analytics, discovery ranking, subscriptions, international territories and multilingual editions.

## Release gates
No paid public streaming until the platform-wide 90/10 policy, the 70% minimum rights-pool safeguard, revenue waterfall and recording/publishing allocations are documented in creator contracts and rights accounting. No client-written play counts or earnings. No payout without cleared funds, authorised payout method, required verification and reconciled ledger. No public deployment until security, RLS, media, payments and rollback are verified.
