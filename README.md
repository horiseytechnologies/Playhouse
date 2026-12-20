# Abraka Life prototype

A browser-playable 2D top-down prototype built with HTML, CSS and JavaScript. No 3D rendering, 3D models or external game engine.

## Structure
- index.html: game shell and interface.
- style.css: responsive UI and touch controls.
- js/config.js: editable world data, map locations, NPCs, inventory and player appearance.
- js/characters.js: procedural 2D player, NPC and zombie sprite drawing.
- js/world.js: tile map, roads, buildings, vegetation and world rendering.
- js/ui.js: reusable modal and toast interface.
- js/game.js: movement, camera, interactions, world switching and prototype state.

## Controls
Desktop: WASD or arrow keys; E to interact. Mobile: on-screen directional pad; Interact button. Spirit button toggles Spirit World presentation.

## Current playable slice
One small Delta State / Abraka campus neighbourhood, procedural character sprites, campus gate, library, hostel, buka, market and community square, basic interactions, energy, health, money, inventory, journal and first exploration objective. Spirit World visual mode and placeholder hostile entity.

Multiplayer, accounts, persistent saves, asset ownership, full combat and external payments are not implemented.

Edit js/config.js to change locations, NPCs, inventory and player appearance. Edit js/world.js and js/characters.js to change the visual assets. Systems are separated for replacement and expansion.
