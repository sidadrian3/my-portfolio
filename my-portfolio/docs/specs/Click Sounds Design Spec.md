# Click Sounds Design Spec

> **Changed 2026-12-26:** the speaker is now on by default for every visitor, only "off" is saved, and a hint that the site makes sounds is allowed. See "Speaker on by default" and "The sound hint" in [Shipping Flip Board Design Spec](Shipping%20Flip%20Board%20Design%20Spec.md). Where the two disagree, that spec wins.
>
> **Changed 2026-12-27:** hovering now makes a quieter tap. See "Hover sounds" in [Project Evidence and Hover Sounds Design Spec](Project%20Evidence%20and%20Hover%20Sounds%20Design%20Spec.md).

Source: GitHub issue #12, section 9. Status: approved 2026-12-26, then refined by a design pass (see the end). The sounds were chosen by ear on 2026-12-26.

## Intent

Give the site a small, playful layer for visitors who want it: a speaker button beside the theme toggle that turns on quiet click sounds. Everyone else gets the site exactly as it is now, silent and with nothing extra to download.

## Goals

- Sound is off until a visitor turns it on, and the choice is remembered on that device.
- With sound on, every link, button and Contact topic chip gives one short sound per action.
- The sound library loads only for visitors who have sound on.

## Non-goals

- A volume slider or a style picker for visitors.
- Sounds for typing, page changes, scrolling, the cursor peek or loading.
- Special sounds for project rows or On repeat tabs. They get the standard tap.
- Keeping several open tabs in step. Each tab reads the saved choice when it loads.

## Anti-goals

- Sound on hover, on arrival, or before the visitor asks for it.
- Two sounds for one action.
- A pop-up or hint that advertises the button.

## Approaches considered

**Where the sounds come from**

| Approach | Trade-off | Decision |
|---|---|---|
| [Cuelume](https://github.com/danielwh2/cuelume) | Designed sounds, handles blocked audio and iPhone behaviour. One new dependency, MIT, about 10 KB compressed, not yet 1.0 | **Chosen** |
| Write our own three sounds | No dependency, but each sound needs tuning by ear and we own the browser quirks | Rejected |

**How presses are detected**

| Approach | Trade-off | Decision |
|---|---|---|
| One listener for the whole page | Covers current and future controls from one file | **Chosen** |
| Cuelume's `bind()` with an attribute on every control | Built in, but touches about 14 files, and new controls stay silent until someone remembers the attribute | Rejected |

## Sounds

Style `bubble`, volume 80%.

| Action | Sound | Strength |
|---|---|---|
| Press a link or button, pick a Contact topic | `tap` | subtle |
| Switch theme | `toggle`, forward to light and backward to dark | normal |
| Email copied | `success` | subtle |
| Turn sound on | `tap`, as confirmation | subtle |
| Turn sound off | none | |

The theme switch stays at normal strength because that is how it played on the comparison page. The subtle setting there covered only the tap and copied sounds.

## Behaviour

- **Mouse:** a tap plays as the button goes down. **Touch and keyboard:** it plays on activation, so a scroll that starts on a link stays silent.
- **Topic chips:** play when the choice changes, not on click, because one click on a chip fires several events. Picking the current topic is silent.
- **Controls with their own sound:** the theme toggle, copy button and speaker button are skipped by the page listener and play their own.
- **Copying:** the sound plays only after the copy succeeds. If it fails and the mail app opens instead, there is no sound. Audio is started during the press itself, because iPhones drop sounds that begin after a delay.
- **Returning visitors:** if sound was left on, the library loads after the page is ready. The first press may be silent while it loads.
- **Failures:** if the library can't load, the site stays silent, shows no error and tries again on the next page load or toggle. If storage is blocked, the choice lasts until the page is reloaded.

## Speaker button

- Sits directly left of the theme toggle and matches it: 40×40px, 18px icon, `text-mute`, the same press effect and 150ms icon crossfade.
- The hover colour (`text-ink`) applies only to devices that really hover. On touch it would stick after a tap and blur the on and off states. The theme toggle gets the same fix through the shared component.
- Icons: `FiVolumeX` when off, `FiVolume2` when on.
- Labels: "Turn sounds on" and "Turn sounds off", following the theme toggle's wording pattern.
- Like the theme toggle, it appears once the page is interactive, with its space reserved so nothing shifts. Visitors without JavaScript never see a dead button.
- The two buttons share one component for the icon crossfade rather than repeating the markup.

## Nav on phones

A second button does not fit today: at 360px there are 4px spare, and adding it makes the page scroll sideways by 20px. Below the `sm` breakpoint, link padding drops from 10px to 6px a side and the gap between links goes away. The button pair also moves 10px right, so the last icon lines up with the last footer icon. Measured with both buttons in place:

| Width | Space left after "sid." | Sideways scroll |
|---|---|---|
| 360px | 18px | none |
| 375px | 33px | none |
| 390px | 48px | none |

The narrowest link is 49px wide. Spacing from `sm` up does not change. The site's minimum width is 360px, so narrower screens already scroll sideways.

## Accessibility and privacy

- Sound is never the only signal. Every action keeps its current visual and screen reader feedback.
- Sound does not follow `prefers-reduced-motion`. That setting is about motion, and sound is already opt-in. The icon crossfade does follow it.
- The only thing stored is the on or off choice, in the browser's local storage. Nothing is sent anywhere.

## Files touched

- **New:** `app/lib/sound.ts` (saved choice, loading, playing), `app/components/SoundToggle.tsx`, `app/components/PressSounds.tsx` (the page listener), `app/components/IconToggle.tsx` (shared button)
- **Changed:** `ThemeToggle.tsx`, `nav.tsx`, `CopyEmailButton.tsx`, `ClientLayout.tsx`, `package.json`, `package-lock.json`, `pnpm-lock.yaml`

Cuelume is pinned to exactly `0.2.10`, because a pre-1.0 update could change how it sounds. Both lockfiles must be updated together: an outdated `pnpm-lock.yaml` has broken the Vercel build before.

## Verification

- `npm run typecheck` and `npm run build` pass.
- With sound off, no Cuelume code is requested.
- In a browser: one sound per action for mouse, touch and keyboard, none on hover, and the choice survives a reload.
- Nav checked at 360, 390 and 1440px, in both themes, with no sideways scroll or console errors.
- **By Sid:** listen on a computer and on a real iPhone. Automated checks can confirm that a sound started, not that it is audible or pleasant.

## Assumptions

1. The theme switch plays at normal strength, as heard on the comparison page.
2. Links that open another site or the mail app also tap.
3. On an iPhone, the confirmation tap may be silent the first time sound is turned on, because the library is still loading. Later presses should sound.

## Design pass

| Before | After | Why |
|---|---|---|
| Hover colour on every device | Hover colour only with a real pointer | It sticks after a tap on touch screens |
| 8px spare at 360px | 18px spare, icons aligned with the footer | "sid." and "Home" were nearly touching |
| Consider 44px buttons | Keep 40px | Matches the theme toggle, footer icons and copy button |

No new motion: the existing press effect and 150ms crossfade are enough for a control used once or twice a visit.
