# Architecture — NEON DEADFALL (replica-architect)

From replica/recon.md. Single-player browser game; no accounts, no DB needed.

| layer | choice | why |
|---|---|---|
| Rendering | Three.js via CDN import map | mature WebGL, zero build step |
| Game code | one index.html (CSS+HUD+module JS) | simple deploy, easy to inspect |
| Server | Node built-ins static server, zero deps | free Render tier, nothing to install |
| Hosting | Render free web service (render.yaml) | user already uses it; sleeps when idle |
| Audio | Web Audio generated SFX only | **no music** per user; mute toggle |
| State | in-memory run state | no persistence needed; restart resets |

## Entities (in-memory)
Player(hp, stamina, status, crouched, weapons[4], bag), Zombie(type, hp,
speed, damage), Loot(kind, amount), Wave(n, remaining, boss flag),
Score(points, combo, comboTimer).

## Build order (vertical slice first)
1. Shell: start screen + HUD + city scene + player movement/camera.
2. Core loop: shoot zombies, take damage, die/restart.
3. Depth: weapons/reload/aim, stamina/crouch/status, loot/bag/heal.
4. Escalation: waves, types, boss, combo, minimap, rain, touch, SFX.
