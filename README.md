# Shift Work

One hockey career, from the junior bus to the Hall of Fame call. It runs in the browser, works on a phone and saves as you go.

**Play it:** https://zanierm.github.io/shift-work/

Pick one of six positions and leave home at 16. You live with a host family, go to college if somebody turns up with a brochure, sit through the draft, ride the farm-team bus and play 84 games a season, with contracts, trades and injuries along the way. If you get to overtime in game seven, you call the last play. You start with 28 teeth. There are 130 story cards, so careers come out differently.

The teams are real, as they stood for 2026–27: the NHL, its AHL farm teams, the three Canadian major junior leagues and 60 colleges. The players, coaches and trophies are made up. None of it is connected to, or approved by, any league, club or school.

Team logos are built into the page and work offline. Add your own images under "Team logos" on the title screen to override individual teams on this device. Restoring built-in logos removes those overrides.

Logos belong to the respective clubs and schools. Artwork sources include NHL.com, TheAHL.com, Chris Creamer’s SportsLogos.Net and College Hockey News. Individual source URLs are recorded in `src/art.js`.

It's the hockey one. The football one is [Fourth & Forever](https://github.com/ZanierM/fourth-and-forever).

## Playing without a connection

Do this once, while you're online: open the game in your phone's browser, add it to your Home Screen, and open it from there. When the title screen says there's a copy on this device, it's ready for airplane mode.

On an iPhone, the Home Screen version keeps its own save, so start your career there. A career you've started in Safari won't carry over.

## Changing it

`index.html` is the whole game in one file. It's built from `src`, so make changes there and then run:

    node build.js

| File | What's in it |
| --- | --- |
| `src/data.js` | Teams, farm teams, juniors, colleges, positions, pay and names |
| `src/engine.js` | The rules: ratings, seasons, the draft, contracts, teeth, the Hall of Fame |
| `src/cards.js` | The story cards, the overtime plays and the endings |
| `src/art.js` | Everything drawn: the headshot, badges, rink, plays and the Kettle |
| `src/ui.js`, `src/style.css` | The screens, and the logo loader |
| `sw.js`, `manifest.webmanifest`, `icon-*.png` | What lets it go on a Home Screen and open without a connection |

Three checks, all with plain Node and nothing to install:

- `node test/sim.js 300 sensible` plays 300 careers in each position and prints how they went. That's how the difficulty was set.
- `node test/fuzz.js 2000` plays at random, looking for anything broken.
- `node test/lint.js` looks for slips in the story text and the team lists.

## Fonts

Bowlby One and Work Sans, both under the SIL Open Font License. The licences are in `src/fonts`.
