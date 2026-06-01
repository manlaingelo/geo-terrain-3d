# Product

## Register

product

## Users

The depicted user is a precision terrain explorer: an analyst, surveyor, or outdoor planner inspecting real-world geography by coordinate, zoom, and live area readout. They work by jumping to exact lat/lon, dialing detail against coverage, and reading telemetry off a floating HUD layered over a 3D scene.

The actual evaluating audience is a craft reviewer (an client or hiring stakeholder) judging whether the build demonstrates the ability to ship polished, restrained, technically credible 3D UI. Two consequences follow: the interface must hold up under close inspection rather than at a glance, and visible polish is itself a deliverable, not a nice-to-have.

## Product Purpose

A 3D geographic visualization tool. It renders real terrain (Terrain-RGB / MapTiler), lets the user select position and zoom, computes the rendered area in km, ships Mongolian landscape presets (Khuiten Peak, Otgontenger, Khorgo Volcano, Terelj, Khuvsgul Lake), and optionally classifies terrain type via Gemini. Success: the user reaches any location and reads accurate spatial telemetry without the chrome ever competing with the terrain, and a reviewer comes away convinced the craft is production-grade.

## Brand Personality

Precision instrument. Mission-control / cartographic console: confident, technical, telemetry-forward. Three words: precise, composed, instrumental. The voice is a calm flight-deck readout, never a marketing pitch. Numbers are first-class (tabular, monospaced); labels are terse, tracked, uppercase. Emotional goal: the quiet trust you place in a well-built instrument, not excitement or delight.

## Anti-references

The interface must not read as any of these:

- **Generic SaaS dashboard.** No card-grid clutter, no hero-metric template (big number / small label / supporting stats / gradient accent), no purple gradients, no decorative glassmorphism.
- **Gaming / sci-fi HUD.** No neon-on-black, no angular cyber frames, no glow overload, no fictional-spaceship telemetry. The technical feel comes from restraint and accuracy, not effects.
- **Corporate GIS tool.** No dense ESRI/ArcGIS toolbars, no gray enterprise chrome, no 1990s technical density.
- **Consumer map app.** No Google/Apple Maps chrome: no heavy pins, no rounded blue buttons, no floating action buttons, no playful color, no bottom sheets.

## Design Principles

1. **The terrain is the subject.** Chrome floats over the 3D scene and recedes; it never boxes the view in or competes for attention. If a panel fights the terrain, the panel loses.
2. **Instrument, not decoration.** Every element reads as functional telemetry. A value, a control, or a label, nothing ornamental. Effects must earn their place by clarifying, not by impressing.
3. **Craft is the message.** Because the evaluating audience judges polish, restraint and fine detail are the proof. Tight rhythm, honest states, and consistent treatment matter more than features.
4. **One voice, earned.** A single accent carries active, live, and call-to-action meaning; its rarity is what makes it legible. Secondary color is reserved for genuine semantics (terrain), never spent on decoration.
5. **Quiet confidence over density.** Hierarchy and spacing do the work that neon, borders, and boxes do in lesser tools. Calm reads as competent.

## Accessibility & Inclusion

Target WCAG 2.1 AA. The implementation already establishes the baseline and future work must preserve it:

- A single consistent, accent-tinted `:focus-visible` ring on every interactive control.
- `prefers-reduced-motion` fully honored: entrance, transition, and scroll motion collapse to near-instant.
- Semantic landmarks (`header`, `nav`, dialog roles) and `aria-label` / `aria-pressed` on icon-only and toggle controls.
- Live telemetry uses tabular numbers so changing values do not reflow.
- Color is never the sole signal: active states also shift background and weight, so the accent-vs-neutral distinction survives color-blindness and the dark, low-ambient context the tool is built for.
