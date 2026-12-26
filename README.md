# 3D-Game-Lucknow-Ambulance-chaser

## Siren Rush

Open index.html in a WebGL browser to play offline. The procedural Three.js models, shaders, road textures, billboards and UI are generated locally. Fonts and the engine are embedded in the build along with their licenses.

### Garage and Driver Studio

Pick a driver, a crew member from Police, Security or Medical, and a vehicle from Core or Rescue. The bottom row returns to any equipped slot. Rotate with left and right arrows or drag. Use the middle preview button to cycle animations or open a side door. Select saves immediately to localStorage for the current browser and origin. File URL storage may change when moving the game.

All 20 humans and the 108 Voxel Van are free. Victories pay 150 rescue points plus one point per 100 score. Other vehicles cost 125–250 points. Unlocking also equips the model. Open the mission briefing for upgrades and customisation. Body paint and stripe customisation apply to the 108 Voxel Van.

### Play

- Rescue takes you 2,500 metres in 60 seconds. Complete each city to unlock the next. The route is fictional.
- Steer with A/D, left/right arrows or drag. Space or Shift triggers Siren-Nitro. Pass closely to recharge. Centre on orange ramps to gain distance. Press C for camera and Escape for pause.
- Arcade uses your rescue vehicle and adds crew combat against purple riders. Q kicks, E punches and N spends one of three nitro charges. The crew rides pillion on the Bike Ambulance. Use the on-screen buttons on touch devices.
- Road Rage is a separate motorcycle challenge using J and K. It has a dedicated sport bike and does not replace your rescue selection.
- Settings include graphics quality, audio, reduced motion, steady lights and overhead camera. Use lower graphics on slower devices.

### Build and test

Use Node 24 and npm. The checked-in build runs without installing development dependencies.

    npm ci
    npm run build
    npm test

The build bundles game.js into shell.html using esbuild. Tests require Microsoft Edge installed locally. qa.cjs runs instrumented checks in an isolated browser including a simulated route. studio-test.cjs exercises the built file at 1280×720 and 390×844 and uses test-only browser storage to fund a purchase. It records screenshots and estimates frame rate using animation callbacks. Headless measurements do not establish physical-device performance.

The source uses shared geometry, grouped voxel parts, instanced foliage, pooled effects, a capped pixel ratio and distance-based visibility. Saved games are local to the browser. There is no backend.

### Lucknow 3D Collection

Open 3D Collection from either studio section. Browse 102 procedural exhibits across People, Transport, City, Equipment and Effects. Previous and Next cycle through the full set. Return to studio restores the preview without changing the equipped team. Collection models are static studies. The playable roster uses separate articulated models.

The game includes recipes.json. To regenerate it after editing the supplied pack, run `python compile-pack.py ../Lucknow_Ambulance_3D_Pack/source` followed by `npm run build`. Only run the compiler on trusted Python source. It records primitive drawing commands and leaves Blender exports and texture images out of the build. The renderer simplifies bevels, lighting and labels and fits each exhibit to the platform.

In Rescue, press Q or tap Kick for a wider strike, or use E or Punch at close range. Time the action just before reaching a barricade. Clearing it earns 100 points or 300 with Hospital Guard. Look for the stretcher, oxygen cylinder, cones and medical kit at the hospital.
