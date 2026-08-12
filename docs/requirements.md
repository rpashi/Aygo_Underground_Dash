# Requirements: Aygo Underground Dash

## Project Overview

Aygo Underground Dash is a beginner-friendly portfolio project that simulates an auxiliary digital gauge display for an ESP32-style microcontroller. The visual style is inspired by early-2000s street racing game dashboards, especially the high-contrast neon look associated with Need for Speed Underground, but the project must remain an original design rather than a copy of any protected game interface.

The project is intended as a safe simulator and learning exercise. It should show how embedded software can read or generate vehicle-like data, render a useful dashboard UI, and separate hardware-facing code from simulation logic. It is not intended to replace a Toyota Aygo instrument cluster, modify vehicle safety systems, or be used as a road-certified automotive display.

For beginners: think of this project as a small second screen. Instead of controlling the car, it displays mock or safely sourced values such as RPM, speed, coolant temperature, battery voltage, and warning states. The first version can run entirely from simulated data so the project can be built and demonstrated without connecting to a real car.

## Goals

- Build a visually distinctive ESP32-style digital gauge simulator suitable for a portfolio.
- Keep the system understandable for beginners by separating display, data, configuration, and simulation code.
- Demonstrate embedded UI design, sensor-data modeling, state handling, and hardware-aware constraints.
- Provide a safe learning path before any optional real-world vehicle data integration is considered.
- Present the work professionally as an engineering simulation rather than an automotive safety product.

## Target Users

- Beginners learning embedded development with ESP32-style boards.
- Portfolio reviewers who want to see practical software structure and product thinking.
- Hobbyists interested in digital dashboards, car-themed UI, or simulated telemetry.
- The project author, who needs a clear, explainable build that can be discussed in interviews.

## Beginner Explanations

### What Is an ESP32-Style Project?

An ESP32 is a low-cost microcontroller board commonly used for hobby electronics. It can run code, read sensors, connect over Wi-Fi or Bluetooth, and drive small displays. In this project, "ESP32-style" means the software should be designed as if it could run on an embedded board, even if parts are first tested on a desktop simulator.

### What Is a Gauge Simulator?

A gauge simulator displays values that look like vehicle telemetry. For example, the simulator might show the engine speed rising from 900 RPM to 4500 RPM, then falling again. The values can be fake but realistic. This makes it possible to build and test the dashboard safely without connecting to a car.

### What Is Auxiliary?

"Auxiliary" means additional or secondary. The project must not replace the car's original speedometer, warning lights, or legal instruments. It is only an extra display for learning, styling, and demonstration.

### What Is NFS Underground-Inspired?

The project may use a general visual mood: dark backgrounds, sharp contrast, neon accent colors, glowing gauge arcs, compact digital readouts, and tuner-era energy. It must not use official game logos, copyrighted UI screenshots, exact layouts, or brand assets from Need for Speed, Electronic Arts, Toyota, or other protected sources.

## Functional Requirements

### Display and UI

- The system shall display a main dashboard screen with simulated vehicle telemetry.
- The dashboard shall include at least speed, RPM, coolant temperature, battery voltage, and gear or drive-state information.
- The dashboard shall include visual gauge elements such as bars, arcs, numeric readouts, or warning indicators.
- The UI shall use an original underground-racing-inspired style with high contrast and readable typography.
- The UI shall remain readable in a small-display format typical of ESP32 projects.
- The UI shall avoid copying official Toyota, Need for Speed, or Electronic Arts assets.
- The system shall support at least one warning state, such as high coolant temperature or low voltage.
- Warning states shall be visually distinct from normal states.
- The dashboard shall include a startup or splash state that transitions into the main display.
- The dashboard shall include a disconnected, paused, or simulation-only state so viewers understand when data is not live.

### Simulated Telemetry

- The first version shall generate telemetry without requiring a real vehicle connection.
- Simulated telemetry shall change over time in a realistic way rather than jumping randomly every frame.
- RPM shall generally rise and fall in relation to simulated acceleration.
- Speed shall generally increase, decrease, and idle in plausible ranges for a small city car.
- Coolant temperature shall warm up gradually and remain within a normal operating range unless a warning scenario is triggered.
- Battery voltage shall stay in a plausible range and support a low-voltage warning scenario.
- The simulator shall include at least one demo drive cycle, such as idle, accelerate, cruise, brake, and stop.
- The simulator shall allow repeatable test scenarios so the same behavior can be demonstrated reliably.

### Controls and Configuration

- The project shall provide a simple way to switch between normal demo mode and warning demo mode.
- The project shall provide a simple way to adjust theme colors or select from a small set of themes.
- The project shall keep configuration values separate from core display logic where practical.
- The project shall document any required hardware assumptions, such as screen size, board type, and input buttons.
- The project should support at least one physical or simulated input for cycling display modes.

### Hardware-Oriented Behavior

- The software shall be designed with small-screen and microcontroller constraints in mind.
- The system shall avoid requiring expensive or specialized hardware for the beginner version.
- The project shall be able to run in a simulation mode before hardware is connected.
- If implemented on hardware, the display update rate shall feel smooth enough for dashboard use while preserving readability.
- The project should isolate hardware-specific code so it can be replaced during desktop testing.

### Documentation

- The repository shall include beginner-facing setup instructions in later project documentation.
- The repository shall explain the difference between simulated data and real vehicle data.
- The repository shall include screenshots, demo images, or a short video once a visual prototype exists.
- The repository shall document safety limits and out-of-scope automotive use clearly.
- The repository shall include a CV-friendly project summary suitable for a portfolio README.

## Non-Functional Requirements

### Usability

- The UI shall be readable at a glance.
- Important values shall use larger text or stronger contrast than decorative elements.
- Warning states shall not rely on color alone; they should also use labels, icons, shape, or animation.
- The interface shall avoid excessive visual clutter, especially on small displays.
- The simulator shall be easy to demo without needing a car, garage, or diagnostic adapter.

### Maintainability

- The codebase should separate telemetry generation, display rendering, configuration, and hardware integration.
- Names in the code should be beginner-readable and avoid unnecessary abbreviations.
- Constants such as maximum RPM, warning thresholds, and display colors should be easy to find.
- The project should prefer small, focused modules over one large file where practical.
- Documentation should explain why important design decisions were made.

### Performance

- The dashboard should update smoothly enough that gauges appear responsive.
- The display code should avoid unnecessary redraws if the chosen hardware or graphics library benefits from partial updates.
- Animations should be lightweight enough for ESP32-class hardware.
- The simulator should avoid blocking delays that make controls feel unresponsive.

### Reliability

- The simulator shall handle missing or invalid data by showing a safe fallback state.
- Values shall be clamped to expected ranges before display.
- Warning states shall have clear thresholds and predictable behavior.
- The project shall avoid behavior that could mislead a viewer into thinking simulated data is live vehicle data.

### Portability

- The project should be structured so the display logic can be tested without the final hardware.
- Hardware-specific dependencies should be documented.
- The beginner version should avoid requiring proprietary automotive tools.
- The project should allow future migration between display sizes or graphics libraries with limited rewriting.

### Accessibility and Readability

- Text and numbers shall have enough contrast against the background.
- Critical labels shall not depend on tiny text.
- Color choices should account for common color-vision differences where practical.
- Decorative effects such as glow, blur, or animation shall not reduce legibility.

## Safety Constraints

- The project shall be treated as a simulator and auxiliary display only.
- The project shall not replace any factory Toyota Aygo dashboard, speedometer, warning light, or legal instrument.
- The project shall not control throttle, brakes, steering, airbags, immobilizer, engine management, or other safety-critical systems.
- The project shall not encourage modifying vehicle wiring without proper expertise.
- Any future real vehicle data integration shall be read-only unless a qualified automotive safety review explicitly approves otherwise.
- Any future OBD-II, CAN bus, or sensor connection shall be documented as optional and advanced.
- The UI shall clearly distinguish demo data from live data.
- The project shall not be used while driving unless installed, positioned, and validated in a way that does not distract the driver or obstruct required instruments.
- The project shall avoid displaying inaccurate safety-critical information as if it were authoritative.
- The documentation shall include a disclaimer that the project is not road-certified automotive equipment.

## Out of Scope

- Replacing the Toyota Aygo factory instrument cluster.
- Certifying the display for road use.
- Controlling any vehicle system.
- Writing to a vehicle CAN bus.
- Reverse engineering proprietary Toyota systems.
- Using official Need for Speed, Electronic Arts, or Toyota branding assets.
- Building a full infotainment system.
- Adding navigation, music playback, phone pairing, or internet services in the first version.
- Supporting every ESP32 board and display combination.
- Guaranteeing accuracy against real vehicle telemetry.
- Designing custom automotive-grade electronics for permanent in-car installation.

## Assumptions

- The first version will use simulated telemetry rather than live vehicle data.
- The target hardware will be ESP32-class or similar, with a small TFT, OLED, or LCD display.
- The project may also include a desktop preview or mock mode to speed up development.
- The intended car theme is Toyota Aygo-inspired, but the project does not require connection to an actual Toyota Aygo.
- The visual design will be original and only loosely inspired by early-2000s racing-game aesthetics.
- The builder is a beginner or early-career developer, so documentation should explain both the what and the why.
- The project will prioritize a polished demo and clear architecture over advanced automotive integration.
- Any real hardware installation would be temporary, reversible, and non-safety-critical unless reviewed separately.

## CV and Professional Positioning

This project should be positioned as an embedded UI and simulation project, not as a modified car safety system. The strongest professional angle is that it shows practical engineering judgment: building something visually engaging while respecting safety boundaries, hardware constraints, and maintainable software design.

Suggested CV wording:

> Built an ESP32-style auxiliary digital gauge simulator with original racing-inspired UI, simulated vehicle telemetry, warning-state handling, and beginner-friendly embedded architecture documentation.

Portfolio strengths to highlight:

- Embedded systems thinking with ESP32-class constraints.
- UI design for small screens and glanceable information.
- Simulation of realistic telemetry without unsafe vehicle integration.
- Clean separation of data generation, rendering, configuration, and hardware layers.
- Safety-aware requirements and scope control.
- Ability to turn an enthusiast concept into a professional, explainable software project.

Interview talking points:

- Why the first version uses simulated data before any vehicle connection.
- How the UI balances style with readability.
- How warning thresholds and safe fallback states are handled.
- How the project could later support read-only OBD-II or CAN data with extra safeguards.
- What tradeoffs are involved when designing for microcontroller hardware.
- How the project demonstrates both creativity and engineering restraint.

## Success Criteria

- A beginner can understand what the project is and what it is not.
- The project can be demonstrated without connecting to a real car.
- The dashboard shows realistic, changing telemetry values.
- The visual identity feels tuner-inspired while remaining original.
- Safety constraints are visible in the documentation and reflected in the implementation.
- The project is suitable to discuss in a CV, portfolio, or interview.
