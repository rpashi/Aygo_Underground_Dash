# Aygo Underground Dash

Auxiliary Toyota Aygo digital gauge project.

This is a learning project: first software simulation, later ESP32 hardware, OBD-II data, and a 3D printed side-mounted enclosure.

## Current Version
`v1.0.0` - first clean simulator baseline.

## What Works Now
- One round speed dial.
- Custom Griffin SVG artwork.
- Manual speed and gear input.
- Dynamic speed/gear demo.
- Needle calibrated to SVG dot positions.
- Basic automated tests.

## Run
```sh
cd /Users/rohan/Documents/Aygo_Underground_Dash
/Users/rohan/.cache/codex-runtimes/codex-primary-runtime/dependencies/python/bin/python3 -m http.server 5173 --bind 127.0.0.1
```

Open:

```text
http://127.0.0.1:5173/simulation/
```

## Test
```sh
/Users/rohan/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/bin/node --test
```

Expected:

```text
8 passed
```

## Project Map
```text
Aygo_Underground_Dash/
  grifin_v1.svg
  simulation/
    index.html
    styles.css
    src/
      app.js
      gaugeMath.js
      simulator.js
      themes.js
  tests/
  docs/
  firmware/
```

## Release Notes
See:

```text
docs/release-v1.md
```

## Safety
This is only a simulator right now.

For real car use, it must stay auxiliary. It must not replace or block the factory dashboard, warning lights, airbags, steering, brakes, or ECU wiring.
