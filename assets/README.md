# Artwork provenance

- `deegee-games.svg`: supplied DeeGee Games brand lockup, copied from Math Marsh's `src/assets/brand/deegee-games.svg`. Outlined Montserrat lettering; the supplied font notice is retained in `deegee-games-OFL.txt`.
- `../public/favicon.svg`: code-native extraction of the symbol from the supplied DeeGee Games SVG, on the site's charcoal background.
- `../public/social-card.png`: supplied DeeGee Games gradient artwork, copied from Math Marsh's `src/assets/brand/deegee-games-gradient.png`.
- `all-or-nothing.jpg`: published All or Nothing Steam header, downloaded on 2026-10-20 from https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/4537590/954227cc7543cfb6ceca561e3efd483fdd77d162/header.jpg?t=1792555268 . Store page: https://store.steampowered.com/app/4537590/ .
- `math-marsh.webp`: updated Math Marsh banner from https://github.com/DeeGeeGames/math-marsh/blob/master/src/assets/brand/math-marsh-banner.png , downloaded on 2026-10-23, resized to 1100 × 513 pixels and compressed to WebP for delivery; composition retained.
- `power-up.webp`: published Power Up gameplay thumbnail, copied unchanged on 2026-10-29 from https://experiments.deegeegames.com/images/power-up.webp .
- `steam.svg`: Steam icon from Simple Icons, https://github.com/simple-icons/simple-icons/blob/develop/icons/steam.svg . CC0 notice retained in `simple-icons-LICENSE.md`. The original path is retained with the fill set to the button foreground color. Steam and its logo belong to Valve.
- Browser, source, and playground flask icons: small inline code-native SVG shapes in `index.html`.

- `reactionator.webp`: development screenshot captured from Reactionator for its homepage card.

## Screenshot galleries — updated 2026-11-08

All files under `screenshots/` are genuine in-game captures, compressed to WebP without synthesized content. Local browser captures retain the complete 1440 × 900 viewport. All or Nothing uses resized copies of its published Steam screenshots (1440 × 810) because its browser site presented a Cloudflare verification screen.

| Files | Source | Views in order |
| --- | --- | --- |
| `math-marsh-01.webp` through `-03.webp` | https://mathmarsh.deegeegames.com/ | Medium addition arcade; Easy multiplication Practice; Expert subtraction arcade |
| `all-or-nothing-01.webp` through `-03.webp` | https://store.steampowered.com/app/4537590/ | Solo card selection; multiplayer board; Daily Board |
| `starward-tide-01.webp` through `-03.webp` | https://starwardtide.deegeegames.com/ | Terra production and orbital fleets; wide First Command map; carrier race |
| `reactionator-01.webp` through `-03.webp` | http://reactionator.deegeegames.com/ | Four-player Mouse to Cheese; Matching Flag; Circle among Squares |
| `gateward-01.webp` through `-03.webp` | https://gateward.deegeegames.com/ | Convoy underway; drydock and fortress construction; tactical radar and escort coverage |
| `dreadwake-01.webp` through `-03.webp` | https://experiments.deegeegames.com/games/dreadwake/ | Outer Picket with Aegis active; incoming volley; wider tactical view |
| `heavy-rig-01.webp` through `-03.webp` | https://heavyrig.deegeegames.com/ | Garrison defense; Kestrel condition/loadout in Mech Bay; frontier contracts |

`thumbnails/starward-tide.webp`, `gateward.webp`, `dreadwake.webp`, and `heavy-rig.webp` are 480 × 300 derivatives of each game’s first new screenshot. These replace the earlier card imagery. Existing Math Marsh and All or Nothing banners, Reactionator card image, and Power Up artwork remain in use.

Reactionator was captured over HTTP because the HTTPS endpoint returned `ERR_CERT_COMMON_NAME_INVALID` during capture; the existing catalog destination is retained.

Official All or Nothing source images (downloaded 2026-11-08 and resized from 1920 × 1080):

1. https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/4537590/45037abdee35aa9d45def1e82d3be8153e1c4c12/ss_45037abdee35aa9d45def1e82d3be8153e1c4c12.1920x1080.jpg?t=1792555268
2. https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/4537590/9a06f3288f50a82044b7057edcb56894679e9a7b/ss_9a06f3288f50a82044b7057edcb56894679e9a7b.1920x1080.jpg?t=1792555268
3. https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/4537590/38300a7fb505ba17436cfc9e0a118169a56a0a86/ss_38300a7fb505ba17436cfc9e0a118169a56a0a86.1920x1080.jpg?t=1792555268

## Wheel gameplay previews

The clips in `../public/previews/` start in gameplay and are reframed to keep the main action near the center of the disc. They use H.264 MP4 with fast-start metadata and no audio tracks.

| Clip | Duration | Footage |
| --- | --- | --- |
| `math-marsh.mp4` | 24.8 s | Arithmetic arcade gameplay cut from the official [Steam Gameplay Trailer](https://store.steampowered.com/app/4927380/Math_Marsh/). |
| `all-or-nothing.mp4` | 16 s | Solo and local multiplayer boards cut from the official [Steam Release Trailer](https://store.steampowered.com/app/4537590/). |
| `starward-tide.mp4` | 25 s | Recorded on the [browser build](https://starwardtide.deegeegames.com/) in First Command, with fleet dispatches and planet captures. |
| `reactionator.mp4` | 15.7 s | Captured from the [Reactionator browser build](https://github.com/DeeGeeGames/Reactionator/tree/dd52531cfb3c08438613fe2fc002a112c25de18f). Four labeled four-player rounds show Circle among squares, Matching Flag, Matching Pair, and Mouse to Cheese, each with a scored answer. |
| `gateward.mp4` | 22.2 s | Recorded on the [browser build](https://gateward.deegeegames.com/) during the Kepler and Iron Crossing convoy passages. |
| `dreadwake.mp4` | 22.5 s | Recorded on the [browser build](https://experiments.deegeegames.com/games/dreadwake/) in Outer Picket and the independent repair-tender crossing. |
| `heavy-rig.mp4` | 24.8 s | Gameplay from the December 18 Heavy Rig Steam trailer (91fc95e), cropped for the disc. Includes a desert duel, squad combat, convoy defense, a facility raid and a night battle. |

## Launcher audio

The four WAV files under `audio/` are original synthesized UI effects created for the launcher, with no third-party samples. Arcade pip plays on a title change, Deck engage on launch, and Glass pair supplies separate open and back sounds for Details.

## Experiments

Overburn, Hellrain and Iron Cathedral use the original cover files from [DeeGeeGames/playground at a715e18](https://github.com/DeeGeeGames/playground/tree/a715e18/games). Broadside uses its preview image. Breachline uses a 1280 × 720 gameplay capture from a local build of the same revision.

The nine additions from Sunderlight through Skybreak use [Playground artwork at 0678b9a](https://github.com/DeeGeeGames/playground/tree/0678b9a/games). Sunbell Express uses `sunbell/public/art/0.webp`. The other eight use each game’s `public/cover.webp`. Images wider than 1100 pixels were resized to 1100 × 619.

The 13 additions from Meridian Fall through Thornveil use [Playground artwork at 2b8ada5](https://github.com/DeeGeeGames/playground/tree/2b8ada5/games). Moonforge uses `moonforge/public/art/cover.webp`. The others use each game’s `public/cover.webp`. Covers wider than 1100 pixels were resized to that width with their original aspect ratios.
