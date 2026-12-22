# Buggin' Lyf

**Buggin' Lyf** is a 2D top-down browser survival-crafting game about backlog pressure. Work, bugs and messages hatch faster than you can clear them. Each wave is the backlog; every finished task becomes a weapon.

The game is a small HTML5 canvas project with no libraries, build step or client-side API key.

## Demo & Screenshots

- **Demo video:** 

https://github.com/user-attachments/assets/ecd2e3b9-9e91-4538-8ee4-6080266538b6

| Main Menu | Crafting Screen |
| --- | --- |
| ![Main menu](./media/01-home-screen.png) | ![Crafting screen](./media/02-craft-screen.png) |

| Crafted Weapon | Wave 1 Combat |
| --- | --- |
| ![Crafted weapon](./media/03-crafted-weapon.png) | ![Wave 1 combat](./media/04-wave1-combat.png) |

| Recipe Book | |
| --- | --- |
| ![Recipe book](./media/05-recipe-book.png) | |

## How to play

1. Start a run from the main menu.
2. Survive the wave using the starter Ruler Whack and any crafted weapons.
3. Collect dropped items, then combine two items between waves.
4. Equip weapons from the hotbar or recipe book and clear the next wave.
5. Use thornbushes for cover when the pressure is high.

Wave 1 has three slow ants and is designed to be winnable with the starter weapon. Later waves add more bugs, edge telegraphs and a rising on-screen cap. Each wave begins with a short breather and ends at the craft screen. Weapon ammo refills when a wave ends.

## Bugs

| Bug | Behaviour |
| --- | --- |
| Ant | Swarms in for melee bites. |
| Grasshopper | Pauses, then leaps toward the player. |
| Wasp | Strafes and fires stingers from range. |
| Bombardier | Marks the ground, then lobs acid that burns bushes. |
| Stag Beetle | Winds up a slow, armoured charge. |
| Moth Queen | Alternates ant spawns with heavy attacks. |

New bug types arrive as the wave count rises. The Moth Queen is the largest and toughest bug.

## Weapons

Recipes create weapons with one of five types. Each recipe also selects one variant from its recipe hash, so the same recipe is consistent across runs.

| Type | Variants |
| --- | --- |
| Slash | Wide Sweep, 360 Spin, Forward Lunge |
| Throw | 3-Shot Spread, Returning Boomerang, Edge Ricochet |
| Blast | Delayed Burst, Chain Burst, Pull Implosion |
| Shield | Projectile Reflect, Contact Damage, Speed Boost |
| Trap | Mine, Spike Line, Sticky Web |

Weapons have Common, Rare, Epic or Legendary rarity. Crafted weapons use ammo and show their remaining count; depleted weapons stay in the hotbar as `EMPTY` until the next wave refill. The starter Ruler Whack has unlimited uses. Attacks show their type-specific preview and effect, with hit flash, knockback, particles, screen shake and damage numbers.

## Hiding

Standing in a living thornbush hides the player and regenerates health while bugs search the last seen position. A bug searching near the bush can flush the player out. Attacking reveals the player briefly. Bombardier acid can destroy a bush until the next wave, and the director can send flankers toward the bush used most often.

## Modes and saved data

- **Daily Run:** uses the date as its seed, so the day's waves and drops are repeatable.
- **Endless:** uses a random seed for each run.

Best wave and discovered recipes are stored in `localStorage` under the `bb_best` and `bb_book` keys. If storage is unavailable, the game continues with empty saved data.

## Controls

| Input | Action |
| --- | --- |
| W A S D | Move |
| Mouse | Aim |
| Click | Use the selected weapon |
| 1 to 6 | Select a hotbar weapon |
| N | Pause and show the weapon card |
| M | Pause and show the recipe book |
| U | Mute or unmute sound |
| Esc | Close the card or recipe book |
| R | Retry after game over |

## AI and crafting

The browser sends only an ingredient pair to `api/craft.js`. The server-side function optionally asks Gemini for a two-word physical name, a weapon type and a short dry line. The server rejects invalid text and the browser falls back to a local generator when the request fails or no key is configured. The Gemini key is read from `GEMINI_API_KEY` on the server and never reaches `index.html`.

Weapon stats, rarity, ammo capacity and variant come from a capped hash of the sorted ingredient pair. A recipe therefore keeps the same gameplay result, even when the AI name service is unavailable. Discovered recipes are cached locally and can be reviewed with **M**.

## Run locally

There is no build step. Open [index.html](./index.html) directly in a browser for the local fallback, or serve the folder with any static server:

```bash
npx serve .
```

The game works without network access or an API key. The Gemini-backed name request is optional.

## Deploy to Vercel

1. Import this repository into [Vercel](https://vercel.com).
2. Add `GEMINI_API_KEY` to the project environment variables.
3. Optionally add `GEMINI_MODEL` to select a supported Gemini model.
4. Deploy the project with the default static output settings.

No `vercel.json` is required. Vercel serves [index.html](./index.html) and detects [api/craft.js](./api/craft.js) as a CommonJS serverless function.

## Project structure

```text
index.html     HTML, CSS and the complete canvas game
api/craft.js   Server-side Gemini recipe endpoint with validation
README.md      Project guide and deployment notes
.gitignore     Local dependencies, environment files and build output exclusions
```

## Known limits

- Keyboard and mouse only; there are no mobile controls.
- Character and bug art is procedural pixel-style canvas drawing; there are no external sprites.
- Best wave and recipes are local to the browser profile.
- Balance has received smoke testing but not a full playtest across every wave, recipe and bug combination.
- A live Vercel deployment and a real Gemini response require the user's Vercel project and API key.
