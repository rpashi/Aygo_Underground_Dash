# Release v1 - First Clean Simulator

## Story
This version is the first clean software milestone for the Toyota Aygo auxiliary dash project.

The goal was not to build the full car system yet. The goal was to make one believable round gauge, using your own Griffin SVG artwork, and prove that the needle, speed value, and gear value can be controlled clearly.

This is now a small, understandable simulator instead of a messy experiment.

## What It Does
- Shows one round digital speed dial.
- Uses `grifin_v1.svg` as the accepted visual baseline.
- Draws a moving speed needle in code.
- Shows speed in `KM/H`.
- Shows gear: `N, 1, 2, 3, 4, 5, R`.
- Provides two modes:
  - Manual
  - Dynamic

## Manual Mode
Manual mode is for calibration.

You enter:
- Speed: `0-180 km/h`
- Gear: `N, 1, 2, 3, 4, 5, R`

Then press `Apply`.

The needle moves to the entered speed, and the gear/speed text updates.

## Dynamic Mode
Dynamic mode is a slow demo loop.

It cycles through:
- Reverse
- Neutral
- Forward gears
- Speed ramp up
- Speed ramp down

This is only simulated data. It is not connected to a real car yet.

## Needle Calibration
The speed dots on the SVG are treated as the source of truth.

Current speed mapping:
- `0`
- `15`
- `30`
- `45`
- `60`
- `90`
- `120`
- `180`

The code measures the angle between those points and interpolates between them.

## Project Structure
```text
Aygo_Underground_Dash/
  grifin_v1.svg              Main accepted dial artwork
  simulation/                Browser simulator
    index.html               Page layout
    styles.css               Visual layout
    src/app.js               Dial drawing and interaction logic
    src/gaugeMath.js         Small math helpers
    src/simulator.js         Older simulator helpers kept for tests
    src/themes.js            Theme values still used by current render
  tests/                     Unit tests
  docs/                      Notes, requirements, learning guides
  firmware/                  Early ESP32/Wokwi placeholder work
```

## How To Run
From the project folder:

```sh
/Users/rohan/.cache/codex-runtimes/codex-primary-runtime/dependencies/python/bin/python3 -m http.server 5173 --bind 127.0.0.1
```

Open:

```text
http://127.0.0.1:5173/simulation/
```

## How To Test
```sh
/Users/rohan/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/bin/node --test
```

Expected result:

```text
8 passed
```

## What We Learned
- SVG files can contain hidden or confusing path data.
- Inkscape may not make a bad rendered segment obvious.
- The browser can cache old SVG or JavaScript files.
- Cache-busting with `?v=...` helps confirm the latest file is loaded.
- Keeping visual artwork in SVG and moving behavior in code is a good beginner-friendly architecture.

## Not Included Yet
- Real OBD-II data.
- ESP32/LVGL hardware version.
- Final needle artwork.
- Warning lights.
- Fuel/coolant/oil screens.
- 3D printed enclosure.

## Next Version Ideas
- Move speed calibration into a separate config file.
- Replace code-drawn needle with an SVG/PNG needle asset.
- Add a small RPM or warning-light secondary dial.
- Start matching hardware display size, probably `240x240`.
