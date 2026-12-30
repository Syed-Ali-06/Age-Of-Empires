# Empires: Rise of Realms

A mobile-first, original real-time strategy prototype inspired by classic historical RTS games. It uses original UI and simple emoji/shape art rather than Age of Empires copyrighted artwork or assets.

## Play on a phone
1. Open the repository's **Settings → Pages**.
2. Under **Build and deployment**, select **GitHub Actions**.
3. The workflow in `.github/workflows/pages.yml` will publish the game.
4. Open the Pages URL shown in Settings → Pages on both phones. Add it to the home screen for an app-like shortcut.

## Current prototype
- Canvas tile map, pan, zoom, tap selection and drag selection.
- Four resources plus animals, villagers, construction, repairs, buildings and unit training.
- Three factions, three ages, basic technology, combat, minimap, fog of war and an AI practice opponent.
- A PeerJS private-room connection experiment is included. **Online 1v1 is not yet a complete playable multiplayer mode**: the current state replication does not yet route all guest commands into the host-authoritative simulation. Treat the room-code flow as experimental.

## Important
- No Game Pass is needed. The game is a browser app and does not use Xbox or PlayStation services.
- PeerJS uses a public signalling service in this prototype; availability is not guaranteed. A robust production multiplayer service would need a hosted signalling/relay option and authoritative game-state handling.
- This is an early playable prototype, not a finished Age of Empires-scale game. Pathfinding, balance, save games, full building/unit rules, and multiplayer still need substantial work.
