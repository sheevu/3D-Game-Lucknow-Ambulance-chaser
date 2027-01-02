# 3D-Game-Lucknow-Ambulance-chaser

## Siren Rush

Open index.html in a WebGL browser to play offline. The procedural Three.js models, shaders, road textures, billboards and UI are generated locally. Fonts and the engine are embedded in the build along with their licenses.

### Garage and Driver Studio

Pick a driver, a crew member from Police, Security or Medical, and a vehicle from Core or Rescue. The bottom row returns to any equipped slot. Rotate with left and right arrows or drag. Use the middle preview button to cycle animations or open a side door. Select saves immediately to localStorage for the current browser and origin. For reliable progress across reloads use a stable HTTP address. Direct file storage can reset even when reopening the same file. If storage is blocked, progress lasts only for the session.

All 20 humans and the 108 Voxel Van are free. Victories pay 150 rescue points plus one point per 100 score. Other vehicles cost 125–250 points. Unlocking also equips the model. Open the mission briefing for upgrades and customisation. Body paint and stripe customisation apply to the 108 Voxel Van.

### Play

- Rescue takes you 2,500 metres in 60 seconds. Complete each city to unlock the next. The route is fictional.
- Auto acceleration is on. Use ← and → to steer, ↑ for extra acceleration and ↓ to brake. Space jumps. Hold either Shift to use Siren-Nitro. Release to conserve fuel.
- A kicks left, D kicks right, W punches, and S plays the double horn. C cycles scenic, chase and overhead cameras. Esc pauses or resumes.
- On touchscreens hold the left steering and brake buttons or the right Nitro button. Tap the other actions. Vibration depends on browser and hardware support.
- Medkits restore stability and add three seconds. Canisters recharge nitro. Chain close passes, drifts, ramp jumps, ring boosts and takedowns within four seconds to build a multiplier up to 5×.
- Arcade adds frequent rival riders. Road Rage uses a separate sport bike with three initial nitro charges.
- Settings include graphics, audio, reduced motion and steady lights.

### Build and test

Use Node 24 and npm. The checked-in build runs without installing development dependencies.

    npm ci
    npm run build
    npm test

The build bundles game.js into shell.html using esbuild. Tests use Microsoft Edge by default. Set CHROME_PATH to a Chromium executable to override it. On slower software renderers, set LOW_GRAPHICS=1 and UI_TIMEOUT=60000 for the studio and street tests. qa.cjs runs instrumented checks in an isolated browser including a simulated route. studio-test.cjs exercises the built file at 1280×720 and 390×844 and uses test-only browser storage to fund a purchase. It records screenshots and estimates frame rate using animation callbacks. Headless measurements do not establish physical-device performance.

The source uses shared geometry, grouped voxel parts, instanced foliage, pooled effects, a capped pixel ratio and distance-based visibility. Saved games are local to the browser. There is no backend.

### Lucknow 3D Collection

Open 3D Collection from either studio section. Browse 102 procedural exhibits across People, Transport, City, Equipment and Effects. Previous and Next cycle through the full set. Return to studio restores the preview without changing the equipped team. Collection models are static studies. The playable roster uses separate articulated models.

The game includes recipes.json. To regenerate it after editing the supplied pack, run `python compile-pack.py ../Lucknow_Ambulance_3D_Pack/source` followed by `npm run build`. Only run the compiler on trusted Python source. It records primitive drawing commands and leaves Blender exports and texture images out of the build. The renderer simplifies bevels, lighting and labels and fits each exhibit to the platform.

Use kick or punch just before a barricade to break it for points. Hospital Guard gets a larger bonus.

### Local HTTP preview

Run `node serve.cjs` from the checkout and open http://127.0.0.1:8089/. In another terminal run `node street-test.cjs` to check the served build at desktop, portrait and landscape sizes, including simultaneous touch steering and nitro.

To test garage purchases on a stable origin, keep the server running and run `GAME_URL=http://127.0.0.1:8089/ node studio-test.cjs` in a POSIX shell. Without GAME_URL the studio test exercises direct file access.
