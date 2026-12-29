# NEON DEADFALL

Original 3D zombie-survival game in the browser (Three.js 0.160 via CDN
importmap, incl. `three/addons/`), built clean-room with the Replica skill
pack — see `replica/` for recon, architecture, design, build log and tests.
**No music, ever** — generated WebAudio SFX only (gunfire, groans, rain
ambience), mutable with the SFX button or `M`.

Hold a rain-drowned city block against walkers, runners, spitters, brutes
and the Abomination. Wet asphalt with reflective puddles, sodium lamps,
flickering neon, line-streak rain with ground splashes, procedural PBR
textures (asphalt/concrete/brick/rust/wood/lit facades), PMREM environment
lighting, ACES tone mapping, and optional Unreal bloom on High/Ultra
(dynamic import with silent fallback to direct rendering).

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
- **Daybreak** — dawn lighting, lighter rain, faster/larger/frailer waves.

## Graphics quality
Low / Medium / High / Ultra in the menu — actually drives pixel ratio,
shadow map size (off on Low), rain streak count, splash rate, how many
sodium lamps carry a real point light, and bloom (High/Ultra only).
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
