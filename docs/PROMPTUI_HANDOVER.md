# PromptUI Cloud handover

## Product boundary

Play-Cricket remains the operational system of record for scoring, match
operations, scorecards and verified results. This application is the premium
public experience and content-management layer.

## Launch architecture: no database required

Publish the public website with the seeded repository in `lib/tournament.ts`.
Fixtures, teams, venues, rules and sponsors render immediately without a
database. When official credentials are supplied, the Play-Cricket adapter
becomes the source for available fixture and result data while seeded values
remain the fallback.

Do not create a second tournament-operations database.

## Optional admin content store

Persistent edits from `/admin` need storage, but this can stay deliberately
small. When management is ready, use PromptUI Cloud for a single
`site_content` record/document containing website-only fields such as:

- announcements and venue notices;
- sponsor presentation;
- social and contact links;
- selected gallery items;
- homepage featured content.

Scores, scorecards, tosses, fixtures and official results must not be written
to this content store.

## Admin handover

The `/admin` route already provides a protected management shell. The current
access-code session can be enabled with two Vercel environment values.
PromptUI may later replace it with admin-account authentication and connect the
forms to the single website-content store.

The MK AIR management role may edit website content only. It must not edit
scores, scorecards, tosses or official results.

## Play-Cricket adapter

Create a server-only adapter with:

1. Official site ID and API token stored in environment variables.
2. Scheduled refresh of available fixtures and results.
3. A source and `last_synced_at` field for displayed data.
4. Graceful fallback to seeded fixtures and the official Play-Cricket link.
5. No scraping and no claim of live data unless using the approved widget/feed.

## Required environment values

See `.env.example`. The public site requires no secrets. Admin and Play-Cricket
values should be set only through PromptUI/Vercel project settings when those
features are activated.
