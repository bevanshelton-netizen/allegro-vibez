# ALLEGRO-VIBEZ Music Super App

Unified music, short-video, live and creator-economy experience extending the existing ALLEGRO-VIBEZ platform.

## Existing infrastructure inspected
- Existing GitHub repo: bevanshelton-netizen/allegro-vibez
- Existing static Vercel application and route layout
- Artist OS, Creator Studio, Rights Centre, Artist Wallet and booking workflows
- Active IZAKHONO WebStart Supabase project
- Existing music data tables: allegro_tracks, allegro_releases, allegro_play_events, allegro_creator_wallets, allegro_creator_money_rules, allegro_royalty_transactions, allegro_royalty_splits and allegro_royalty_ledger
- Existing active direct-fan-90-10 rule: 9,000 creator basis points and 1,000 platform basis points; taxes, refunds and payment processing are separately identified as pass-throughs.
- Existing default master ownership: creator owns the master; platform receives a non-exclusive licence by default.
- Direct client writes to allegro_play_events are explicitly denied by existing RLS. This frontend does not bypass that protection.

## Included in this first app surface
- Responsive unified listener and creator interface
- Navigation for Music, Shorts, Live, Creator Studio, Earnings and Account
- Interactive ZAR 90/10 proceeds calculator
- Supabase Auth sign-in and account creation using existing publishable key
- Signed-in user wallet read using existing row-level security
- Honest empty states for unconnected public music, video and live feeds
- Links into existing Artist OS, Creator Studio, Rights Centre and Wallet

## Not represented as live
Public track playback, short-video delivery/feed, livestreaming, ticket checkout, subscriptions, creator media uploads, secure play-event ingestion and payout execution require verified media/storage/payment integrations and server-side event processing. No fabricated catalogue, plays, balances, events or payouts are shown.

The 90/10 calculator is illustrative. It does not charge, create a ledger event or promise a payout. Creator pool allocations must follow verified contributor and rights-holder agreements. The separate streaming-rights-floor rule must be reconciled with the requested 90/10 policy before paid streaming launches.
