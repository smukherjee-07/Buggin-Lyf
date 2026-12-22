# Buggin' Lyf

An enchanted-forest survival game where your never-ending backlog hatches into bugs. Smash the swarm, scavenge ingredients, craft one-of-a-kind weapons and hide in the thornbushes when it gets ugly. It runs in the browser with no installs, no build step and no libraries.

**Play it:** [your-live-link-here]

## The idea

Work, bugs and messages pile up faster than you can clear them. In Buggin' Lyf that pressure becomes a swarm, and the way out is to keep scavenging, crafting and moving.

## How it plays

1. **Fight a wave.** Bugs pour in from the edges of the forest. Aim with the mouse and click to use your selected weapon.
2. **Scavenge.** Bugs drop items such as quills, coffee, mushrooms and fireflies.
3. **Craft.** Between waves, combine any two items into a new weapon. Every pair gives a unique result, and recipes you discover are saved.
4. **Adapt.** Weapons have limited uses, so keep crafting.
5. **Survive.** Every 3 waves a new kind of bug joins, until the Moth Queen arrives.

### Bugs

| Bug | Behaviour |
|---|---|
| Ant | Fast melee swarmer |
| Grasshopper | Melee, leaps at you in short dashes |
| Wasp | Winged, shoots stingers from range |
| Bombardier | Lobs delayed acid that burns bushes |
| Stag Beetle | Slow, heavily armoured |
| Moth Queen | Boss that keeps spawning ants |

### Weapons

Every weapon is one of five types, with a rarity from Common to Legendary and a limited number of uses. Press **N** at any time to pause and read the card for your selected weapon.

| Type | Effect |
|---|---|
| Throw | Flies where you aim and pierces bugs |
| Slash | Melee arc in front of you |
| Blast | Explodes at your cursor after a short fuse |
| Shield | Blocks all damage for 3 seconds |
| Trap | Left at your cursor, detonates on contact |

### Hiding

Thornbushes make you vanish. Bugs walk to the last place they saw you while you regenerate health, but they search, and after a few seconds they flush you out. Attacking from cover reveals you, and acid burns bushes away. Some bugs flank towards the bush you use most, so avoid relying on the same hiding place.

### Modes

- **Daily Run:** everyone gets the same seeded waves and drops that day.
- **Endless:** a random seed every run.

Your best wave and discovered recipes are saved in your browser.

## Controls

| Key | Action |
|---|---|
| W A S D | Move |
| Mouse | Aim |
| Click | Use weapon |
| 1 to 6 | Select weapon |
| N | Pause and show weapon card |
| M | Mute |
| R | Retry after game over |

## AI and crafting

Crafting is deterministic. Stats, rarity and uses come from a hash of the two ingredients, so the same recipe always gives the same weapon. A serverless function (`api/craft.js`) asks Gemini Flash to invent a name, a weapon type and a joke for each new recipe. The code then caps all numbers, so the AI can't make an overpowered weapon. If the AI is unavailable or no key is set, a local generator names the weapon instead, and the game plays the same. The API key stays on the server and never reaches the browser.

## Run it locally

No build step. Open `index.html` in a browser, or serve the folder:

```bash
npx serve .
```

Locally, weapon names come from the built-in generator.

## Deploy

1. Import the repo into [Vercel](https://vercel.com).
2. Add the environment variable `GEMINI_API_KEY` (a free Google AI Studio key works). Optionally set `GEMINI_MODEL`.
3. Deploy. `api/craft.js` becomes a serverless function automatically.

## Project structure

```
index.html     the whole game: HTML, CSS and JavaScript (canvas 2D)
api/craft.js   serverless function that names new recipes with Gemini
README.md
```

## Known limits

- Keyboard and mouse only, with no touch controls.
- Visuals are drawn procedurally, with no sprite art.
- Best score and recipes are stored locally in the browser.
- Balance is still being tuned.