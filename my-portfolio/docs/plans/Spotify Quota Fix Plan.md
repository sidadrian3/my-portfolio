# Spotify Quota Fix Plan

Vercel logs, 2026-12-27: `/api/spotify/top-tracks` and `/api/spotify/recently-played` answer 429 on production and preview. Spotify returns `reason: QUOTA_EXCEEDED` with `Retry-After: 17801`; now playing still works.

## Design

| Root cause | Fix |
|---|---|
| Next's fetch cache key includes the `Authorization` header, so each new token or server instance starts empty | Cache the parsed tracks with `unstable_cache`, keyed by ranking, not by token |
| Errors are not cached and nothing backs off, so every visitor request reaches Spotify during a block | After a 429, make no more calls to that endpoint until `Retry-After` has passed |
| Home asks for 3 tracks and About for 10, so one ranking is fetched twice | Always fetch 10 and trim |

Last played is cached for 5 minutes instead of 60 seconds. Top tracks stay at 1 hour.

Confirmed before the fix with a fake Spotify that counts upstream calls: 10 requests made 10 calls, both while blocked and with a new token each time, and cached tracks were not served during a block.

Limits of the fix: the pause is remembered per server instance, so each new instance can make one call during a block. Requests that arrive together on an empty cache each call Spotify, until the first 429 returns. An old cached entry is served while it refreshes, so the first visitor after a quiet spell may see an older song. What spent the quota is unknown: Spotify publishes no numbers, and the count is shared by every app on the developer account.

## Tasks

- [x] `app/lib/spotify.ts`: pause an endpoint after a 429.
- [x] `app/lib/spotify.ts`: cache top tracks and recently played by their arguments, fetching 10.
- [x] Re-run the fake Spotify harness, `npm run typecheck` and `npm run build` in a temporary copy.
- [x] Commit: `fix(spotify): stop exhausting the Spotify quota`.

## Outcome

**Pipeline outcome:** agentic
**What was fixed:** The number of Spotify calls now depends on time, not on visitors, tokens or server instances. Cached tracks are still shown while Spotify refuses requests, and a refused endpoint is left alone until `Retry-After` has passed.
**Root cause:** Next's fetch cache key included the access token, failed responses were never cached and nothing backed off, so visitor requests went straight to Spotify.
**Decisions made:**
- `unstable_cache`, not Next's fetch cache: it is keyed by the arguments, so a new token does not empty it.
- Last played is cached for 5 minutes: at most 288 calls a day instead of 1,440.
- The pause is kept in memory, not in a shared store: one extra call per new instance is not worth a new service.
**Verification:** UI verified: n/a (no UI changes). Fake Spotify against a production build, 12 checks, 10 of which failed before the fix, all pass after. Typecheck and build pass (build run in a temporary copy). Two-axis review: no hard violations or missing requirements. Escalations: none
**Notes:**
- Not checked on Vercel or against real Spotify, which was refusing requests until about 12:03 UTC on 2026-12-27.
- The quota is shared by every app on the developer account, and Spotify publishes no numbers or window. A `reason: QUOTA_EXCEEDED` body tells it apart from an ordinary rate limit.
- If a permission is revoked while last played is cached, the old list is served instead of a 403.
- To check caching without spending quota, preload a stub over `fetch` with `NODE_OPTIONS=--require` and count the upstream calls.
