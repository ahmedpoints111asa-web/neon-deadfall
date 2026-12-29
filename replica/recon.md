# Recon — zombie survival web game (clean-room)

Date: 2026-12-29. Method: Replica recon rules — public page only, no source
code, no bundles, no assets, no names copied. Our original build: **NEON DEADFALL**.

## Scope
- App: a browser zombie-survival game served as a single public page.
- Slice: the core survival loop (move / fight / loot / survive waves).
- For: the user's own playable web game, deployed free.

## Sources
| source | what it gave |
|---|---|
| https://glitch-beyond-the-dead.vercel.app/ (public page text) | Title, HUD fields (HP 100, ST 100, STATUS HEALTHY, two counters), full control list |
| User's initial inspection note | Same HUD/controls observed in a live view |

Limits, honestly: the page is a canvas game; text fetch exposes only the HUD
labels and controls. Gameplay depth, enemy types, waves, loot and graphics
could not be verified from public text, and per Replica rules we did not read
its code or assets. Everything beyond the observed HUD/controls below is
inference from the genre, marked as such, and our build is original.

## Screen inventory (observed + inferred)
| ID | screen | how | purpose | key components | states |
|---|---|---|---|---|---|
| S01 | Game HUD | load page | play | HP, ST, STATUS, counters, controls hint | healthy (observed) |
| S02 | Start/overlay | inferred | begin run | title, start prompt | unknown |
| S03 | Bag/inventory | I key (observed control) | items | item list | unknown |
| S04 | Death/game over | inferred | end run | score, restart | unknown |

## User flows
```
F01 Survive: S01 move (WASD) -> aim (RMB) -> attack (click/space) -> reload (R)
    -> switch weapons (1-4) -> heal (H) -> use/loot (E) -> bag (I) -> crouch (N)
    edge: stamina drains on run (ST), status changes from HEALTHY when hurt
```

## Components
Health bar (HP), stamina bar (ST), status label, numeric counters, weapon
slots 1-4, controls hint line, bag panel.

## Inferred data model
```
Player  hp, stamina, status, weapons[4], ammo, items(bag), crouched
        evidence: HUD labels + control list   confidence: high for fields, low for internals
Enemy   hp, speed, damage   evidence: genre inference   confidence: low
```

## What cannot / will not be cloned
- The original's name, branding, art, audio, code, levels: owned by its maker — skip.
- Any music: user explicitly wants none in our build.

## Size
M. Hard parts: 3D city performance, enemy AI, wave/boss balancing.
Our build aims to exceed the observed surface: 3 zombie types + boss every
5 waves, combo scoring, minimap, rain/neon city, touch controls, status
effects (bleeding/infection), loot drops.
