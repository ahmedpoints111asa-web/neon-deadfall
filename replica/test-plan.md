# Test plan + results — NEON DEADFALL (replica-test)
Test our clone only; never hammer the original.

F01 Survive loop
- F01-H1 start → wave 1 spawns, HUD HP/ST/status/counters live. (code-reviewed)
- F01-H2 shoot/melee kills zombie → score+combo+feed+loot chance. (code-reviewed)
- F01-H3 reload/switch 1-4/aim/crouch/heal/pickup/bag/grenade keys wired. (code-reviewed)
- F01-E1 empty mag auto-reloads; dry fire click when no reserve.
- F01-E2 bleeding/infection tick HP; bandage/antidote cure via H.
- F01-E3 boss wave 5: boss spawns once, HP bar shows, slam shockwave.
- F01-E4 death → stats screen → restart resets state.
- F01-E5 touch joystick/buttons; mute toggles SFX; no music exists to mute.

Automated checks run 2026-12-29:
- node --check server.js: PASS
- extracted game module node --check: PASS (after fixing one identifier clash)
- local server: GET / 200 (50,441 B), GET /api/health ok:true,
  path traversal attempt 403. PASS
- all $('id') references resolve to elements in the HTML. PASS
- zero <audio> elements / no music files: PASS (SFX are Web Audio generated)

Not done: live browser playtest in this environment (no GPU/browser here);
first real visual/gameplay check happens when the user opens the deployed link.
Known limits: single-player vs AI; zombies path around buildings by
collision push-out only (no navmesh); spitter projectiles ignore cover.
