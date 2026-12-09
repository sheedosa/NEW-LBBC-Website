# LBBC website — working notes

## UX rule
No UI change on taste alone. Each change names a published standard or a measurement taken on this site.

## 2026-11-19 — home page section links
Measured at 320, 390 and 1280px wide:
- "View all" links in the Members, Events, Partners and News headers were four different styles:
  10px grey text (15px tall) on two, 12–14px green text on one, and a white pill on Events.
- The Events pill had no label at all (`t.events.viewAll` did not exist), so the link had no
  accessible name (WCAG 2.4.4, 4.1.2).
- Tap targets were 15–16px tall; WCAG 2.5.8 asks for at least 24px, and 44px is the common target.

Changed: all four now use `src/components/SectionLink.tsx` — 14px brand green (#40774f, 5.4:1 on
white), 44px tall, same arrow. Events link reads "View All Events". The green buttons under the
Members and News sections now share one shape and are at least 44px tall.

Use `SectionLink` for any new section header link.

## 2026-11-19 — council logo ticker size
Owner's request: council member circles on the home page about 15–20% bigger.
Changed in `MemberDirectory` only: 96px → 112px on phones (+17%), 128px → 152px on desktop (+19%).
Animation time per logo scaled 2s → 2.35s so the scroll speed stays the same.
No horizontal overflow at 320, 390 or 1280px. The partners ticker is unchanged (still 96/128px).

## 2026-12-09 — Members page back on GlueUp's live widget
Measured: `public/data/members.json` last updated 3 July 2026; GlueUp answers server requests with
a Cloudflare 403 (re-tested 9 Dec); the scrape schedule is disabled. Members added in GlueUp since
July (e.g. Ajwad Almohrekat) were missing from the Members page.

Changed: `/members` embeds GlueUp's live directory widget again (always current, no sync needed).
The Council / Corporate split and "no Individual tab" asked for in November are on hold: they need
data we cannot fetch reliably without GlueUp API access. Partners box kept.

Still on the July snapshot: the home page council ticker and the site search (Ctrl+K) member results.
"Council" there is a hand-typed list in `scripts/scrape-glueup.js`.

Do not re-enable scraping or work around the bot check. The durable fix is GlueUp's official API
(`organization/:orgId/membershipDirectory/corporateMemberships`), requested via LBBC's account manager.

## 2026-12-09 (later) — split layout back, member list editable in Pages CMS
Owner's decision: keep the Council / Corporate split AND show the latest members now.
- `/members` shows Council then Corporate again (own search + sector filter each, no Individual list).
- `public/data/members.json` is now edited by LBBC staff in Pages CMS → "Member List". It is the
  source of truth for the Members page, the home council ticker and site search until GlueUp API
  access exists. Staff must keep it in step with GlueUp by hand.
- All three views read it through `src/utils/members.ts`, which skips blank rows, removes
  duplicates (Council wins), tolerates missing fields and prefers an uploaded logo.
  Tested with: current file, a CMS-style save with dropped/extra fields, an empty file, a failed load.
- Do not run the old scraper workflow: a successful run would overwrite the hand-edited list.

## Waiting on the owner
- GlueUp API access (LBBC to request). Then: daily sync with validation, council/corporate from
  GlueUp's membership type, and the split Members layout can return.
- LBBC can hide Individual members from the public directory in GlueUp → Membership Settings →
  Membership Directory.
- Arabic text for labels added in November 2026 (they show in English for now).
- The member list started from the 3 July 2026 snapshot; LBBC to add/remove companies and confirm
  Council vs Corporate in Pages CMS (e.g. Ajwad Almohrekat; Eversheds Sutherland, Global CCI, Murzuq Oil).
- Not yet tested with real users.
