# Empires: Rise of Realms

An original browser-based medieval real-time strategy game, inspired by classic historical RTS games. It uses original UI and simple canvas/emoji artwork, not Age of Empires assets.

## Current playable foundation

- Responsive landscape RTS command HUD for phones and laptops, with a minimap, selection information, contextual action grid and map-drag / box-select toggle.
- Three.js angled 3D battlefield with low-poly terrain, water features, stylised trees, distinct procedural buildings, unit figures, fog and age-based building appearance.
- Vendored CC0 KayKit Medieval Hexagon models: house, castle and tree, including their glTF buffers, shared texture and original licence in `assets/kaykit/`. Remaining unit/building visuals are lightweight procedural Three.js meshes.
- Tap-to-select, tap ground to move, tap an enemy to attack, tap a resource to gather, drag box selection, pinch zoom, mouse-wheel zoom, right-click move and WASD/arrow-key camera movement. The HUD includes a Map drag / Box select mode switch.
- Contextual villager economy/military build menus, repair, garrison and stop; military move, attack-move, patrol, guard, stances, formations and stop; building training, research, rally points and queue cancellation.
- Random land maps, resource nodes, fog of war and a minimap.
- Food, wood, gold and stone; trees, berries, deer, sheep and mines.
- Villagers gather, carry resources to a Town Centre or nearby drop-off building, and deposit them.
- Houses increase population; farms produce food; livestock pens periodically breed sheep.
- Core economy and military buildings: Town Centre, houses, farms, mill, lumber/mining camps, market, dock, barracks, archery range, stable, siege workshop, blacksmith, monastery, walls, gates, towers, castle and Wonder.
- Market buy/sell actions, unit production queues and rally points.
- Four age levels with age-gated buildings/units, basic technologies, infantry, spearmen, archers, skirmishers, cavalry, siege units, monks and ships.
- Basic counter bonuses, monk healing/conversion, patrol orders, stances, garrison/ungarrison, production queues and rally points.
- A simple practice AI, weather effects, conquest and Wonder victory timers.
- Experimental private 1v1 room-code connection using PeerJS. The host runs the simulation and guests send commands to the host.

## Run on a phone or laptop

1. Open the published game: https://syed-ali-06.github.io/Age-Of-Empires/
2. On mobile, use landscape orientation for the clearest battlefield view.
3. On desktop, use the mouse and keyboard controls listed in the in-game help.

## 3D asset credits

The bundled house, castle and tree models come from KayKit's Medieval Hexagon Pack, licensed CC0 1.0. Original pack: https://github.com/KayKit-Game-Assets/KayKit-Medieval-Hexagon-Pack-1.0. The original licence is included at `assets/kaykit/LICENSE.txt`.

Three.js is loaded from jsDelivr at runtime; the game retains a 2D fallback if WebGL or the 3D library is unavailable.

## Build checks

Every GitHub Pages deployment runs `node scripts/smoke.cjs` first. It checks JavaScript syntax, duplicate/missing DOM IDs, all bundled glTF dependencies, the CC0 licence, Three.js/GLTFLoader references, initialisation, Practice vs AI startup, animation frames, the Build menu and map-control toggle at simulated desktop and mobile viewport sizes.

This automated smoke test is not a full browser test and does not verify real WebRTC connections or actual touch hardware.

## Not finished / not yet verified

This is still an evolving prototype, not a feature-complete Age of Empires-scale game. In particular:

- Online 1v1 command routing is implemented as an initial host-authoritative flow, but has **not yet been verified between two real devices**. Reconnection, host migration, robust relay/TURN support and disconnect recovery are not implemented.
- Full A* pathfinding, terrain height advantages, water terrain and naval combat rules need implementation.
- Campaign missions, diplomacy, relic victory, formations and advanced siege weapons/tactics remain incomplete.
- Monastery conversion/healing and several unit counter interactions still need balancing and testing.
- The ten requested historical factions and their unique units/buildings are deliberately deferred until the core game and real-device multiplayer are proven stable, as requested.
- The 15–20 minute match target has not been balanced or play-tested.

No Game Pass, Xbox or PlayStation service is required. This is a browser game.
