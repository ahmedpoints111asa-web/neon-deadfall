# Build log — NEON DEADFALL (replica-build)
Clean-room: every line written fresh from recon.md; nothing loaded from the
original's domain; original name/art/copy. No music anywhere.
1. Shell: HUD (HP/ST/status/counters), start/death screens, neon rain city.
2. Vertical slice: third-person move/aim/shoot, zombies, damage, death/restart.
3. Depth: 4 weapons + melee + grenade, stamina/crouch, bleed/infection,
   loot/bag/heal, combo scoring.
4. Escalation: waves, runner/spitter/brute, boss every 5 with HP bar + slam,
   minimap, particles/tracers/damage numbers/camera shake/hitstop, touch.
features.csv clone column updated to yes for all in-scope rows.

## 2026-12-29 — full rewrite (bespoke UI, realistic-ish graphics, 6 modes)
- UI: restricted palette (ink/surface/line/text/muted + single amber accent),
  Archivo/Inter/IBM Plex Mono; asymmetric left menu panel with mode radio
  rows, quality segmented control, SFX toggle, controls grid, START button
  named after the mode; death/win stats grid (TRY AGAIN / CHANGE MODE);
  clean HUD (mono topbar incl. LEFT, vitals, weapon/ammo, minimap, boss bar,
  feed, prompt, banner, crosshair, hurt vignette + low-HP pulse, bag dialog
  with usable items, pause overlay via ESC/P/button, SFX/PAUSE top-left,
  touch stick + FIRE/AIM/PICK/HEAL/JUMP). Responsive 375/768/1440,
  focus-visible, prefers-reduced-motion.
- Graphics: ACES + sRGB; procedural canvas PBR (wet asphalt colour/
  roughness/bump with worn road paint, concrete, brick, rusted car paint,
  wood, building facades with matching emissiveMap windows, neon sign faces);
  wet ground + reflective puddles via PMREM environment from a procedural
  env scene; LineSegments rain + splash particles; FogExp2; sodium
  PointLights budgeted by quality; few neon signs with real flickering
  lights; burning wreck; dynamic-import EffectComposer/RenderPass/
  UnrealBloomPass/OutputPass with silent fallback, bloom High/Ultra only.
  Quality really drives pixelRatio/shadows/rain/splashes/lights/bloom.
- Characters: fully articulated (head/jaw/eyes, jacket torso, upper+lower
  arms/legs, shoes) with weighted walk/run/aim/melee animation; hunched
  muted zombies with amber eyes, drag-leg and head-tilt variation;
  walker/runner/spitter (acid sac + projectiles)/brute/boss (glowing
  cracks, slam shockwave). Distinct pistol/shotgun/rifle/sniper/knife/
  grenade models in hand. Blood/spark/smoke/dust particles (shader points
  with per-particle size+alpha), tracers, muzzle flash sprite + light,
  camera shake, hitstop, damage numbers, headshots, wall-aware raycasts.
- Modes all functional with distinct rules: campaign (breather+loot, boss
  every 5), endless (continuous, clock HUD, timed bosses), boss rush
  (boss+attendants per round, heal loot per boss), hardcore (×1.8 damage,
  half loot, no starting kit, ×2 score), gun game (6-rung ladder, infinite
  ammo, death demotes + respite, knife kill = win screen), daybreak (dawn
  lighting/fog, light rain, 1.5× faster frailer waves). Jump on V/touch;
  Space stays melee. Still zero music: generated SFX + rain ambience, M mute.
- Verified: module extracted + `node --check` OK; every getElementById
  target exists; zero `<audio>`; unpkg three + all four postprocessing
  addons return 200; server.js serves page 200 and /api/health {ok:true}.
  Headless Chromium is policy-blocked on this VM, so no screenshot/runtime
  browser test — static review caught and fixed: wave breather never
  triggering (betweenT), character legs below ground / 2.45 m proportions,
  HUD lines overflowing at 375 px, double mode-select from label+radio.
