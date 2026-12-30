# Empires: Rise of Realms

A mobile-first original real-time strategy prototype inspired by classic historical RTS games. It uses original UI and simple shapes/emoji artwork, not Age of Empires assets.

## Direction
- Realistic medieval presentation, classic real-time strategy pacing.
- Phone-first controls and private 1v1 as the primary multiplayer goal.
- Planned content: animal husbandry, naval warfare, campaigns, diplomacy, siege warfare and weather.

## Run on a phone
1. Open **Settings → Pages** in this repository.
2. Set **Build and deployment** to **GitHub Actions**.
3. Open **Actions** and check the Pages deployment.
4. When successful, open the published URL on both phones and optionally add it to each home screen.

## Current prototype features
- Canvas map, pan, wheel/pinch zoom, tap selection and drag selection.
- Food, wood, gold and stone; resource nodes include trees, berries, deer, sheep and mines.
- Villagers, gathering, construction, repair, buildings, basic military units and combat.
- Three faction choices, three age levels, basic technology, minimap and fog of war.
- A simple practice AI.
- Experimental naval unit/building options and changing weather effects.

## Not finished yet
This is an early prototype, not a finished full-scale RTS. In particular:
- Online room-code play is **not yet functional as a complete two-player game**. The current PeerJS code does not yet provide robust player-side command routing, reconnection, authoritative simulation or anti-cheat.
- Naval combat, animal breeding/herding, diplomacy, campaign missions, advanced siege tactics, proper A* pathfinding, unit formations, save/load and balance remain to be built.
- The current map is land-based; naval features need water terrain and port/ship movement rules.
- The game currently uses a public PeerJS signalling service experimentally. A reliable release needs a maintained signalling/relay strategy and connection testing across mobile networks.

No Game Pass is needed: this is a browser game and does not use Xbox or PlayStation services.
