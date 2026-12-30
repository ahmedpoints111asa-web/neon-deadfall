# NEON DEADFALL

Original 3D zombie-survival game in the browser (local Three.js importmap,
incl. `three/addons/`), built clean-room with the Replica skill pack — see
`replica/` for recon, architecture, design, build log and tests.
**No music, ever** — generated WebAudio SFX only (gunfire, groans, polar
wind), mutable with the SFX button or `M`.

Hold a frozen polar city around a broken, glowing ice core against walkers,
runners, spitters, brutes and the Abomination. The Igloo-spirit scene is
original: pale blue-grey fog, slate blocks and ice shards that slowly
separate and re-form around the core, snow-covered streets and roofs,
instanced drifts/icicles, a fogged LOD mountain ring, aurora ribbons,
falling snow, reflective ice, soft shadows, PBR/HDRI lighting, ACES tone
mapping, and Unreal bloom + icy color grade on High/Ultra (dynamic import
with silent fallback to direct rendering).

## Difficulty
Choose before playing: **Easy / سهل** (default), **Normal / متوسط**,
**Hard / صعب**, or **Nightmare / كابوس**. The choice persists in
`localStorage` and changes zombie health, speed, damage, count, spawn rate,
aggression, loot/healing, score, and the opening grace period. Easy is
deliberately forgiving: fewer, slower, weaker zombies, 9 seconds of grace,
and extra starting loot/healing.

## Engine decision
Babylon.js was evaluated, but a full engine migration would have risked the
working modes, GLB animation, controls, portrait touch layout, and asset
pipeline for no guaranteed visual gain. The game therefore stays on Three.js
and upgrades the renderer instead: PBR materials and HDRI/PMREM environment
lighting, soft directional shadows, planar ice reflection, bloom and color
grading, shader fresnel/SSS/caustics/interior mapping, instanced snow,
drifts, icicles, crystals, traffic and debris, LOD mountains, pooled
particles/tracers, and quality tiers for phones.

## Modes
- **Campaign** — escalating waves, short breather + loot between, boss every 5th.
- **Endless** — continuous flow, no breather, difficulty scales with the clock
  (timer replaces the wave counter; an Abomination hunts you every ~3 min).
- **Boss Rush** — an Abomination every round plus attendants; medical loot
  drops from each boss; every round's boss is tougher.
- **Hardcore** — incoming damage ×1.8, half loot, no starting medical kit,
  score ×2.
- **Gun Game** — each kill with the current weapon climbs the ladder
  pistol → shotgun → rifle → sniper → grenade → knife finish. Infinite ammo;
  going down demotes you a rung and grants a brief respite; the knife kill wins.
- **Daybreak** — pale dawn over the ice, lighter snow, faster/larger/frailer waves.

## Graphics quality
Low / Medium / High / Ultra in the menu — actually drives pixel ratio,
shadow map size (off on Low), snow streak/point count, snow-puff rate, how many
ice lamps carry a real point light, and bloom (High/Ultra only).
Preferences and per-mode best scores persist in `localStorage`.

## Controls
WASD or arrow keys move · Q/E turn · SHIFT sprint · CLICK or hold F fire ·
SPACE melee · RIGHT-CLICK aim/zoom · R reload · 1–4 weapons · G grenade ·
H heal · T pick up (or walk over loot) · I bag (usable
items) · N crouch · V jump · M mute · ESC/P pause. Touch: left stick,
drag to look, FIRE/AIM/PICK/HEAL/JUMP buttons.

Health/stamina, bleeding + infection with bandage/antidote treatments,
combo scoring, loot drops, live minimap, kill feed, boss bar, damage
numbers, headshots, camera shake and hitstop.

## Run
```bash
npm start          # http://localhost:3000  (GET /api/health -> {ok:true})
```
Deploy: Render free web service from this repo (`render.yaml` included).
Note: free instances sleep when idle; first load can take ~a minute.

## Assets
Real CC0 models/textures/HDRI (Quaternius, Kenney, Poly Haven) in `assets/` — see ASSETS.md. No music; generated SFX only.
