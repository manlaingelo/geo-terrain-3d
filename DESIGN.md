---
name: geo-terrain-3d
description: A cartographic instrument console: sodium-lit telemetry floating over live 3D terrain.
colors:
  base: "oklch(0.15 0.012 255)"
  surface-1: "oklch(0.21 0.014 255)"
  surface-2: "oklch(0.27 0.016 255)"
  line: "oklch(0.4 0.015 255)"
  line-soft: "oklch(0.32 0.012 255)"
  ink: "oklch(0.97 0.005 255)"
  ink-muted: "oklch(0.74 0.01 255)"
  ink-faint: "oklch(0.56 0.012 255)"
  signal: "oklch(0.81 0.15 70)"
  signal-strong: "oklch(0.86 0.16 72)"
  signal-ink: "oklch(0.21 0.04 65)"
  terrain: "oklch(0.82 0.13 158)"
typography:
  h1:
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 700
    lineHeight: 1.05
    letterSpacing: "-0.02em"
  h2:
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: "-0.01em"
  body:
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: "normal"
  label:
    fontFamily: "JetBrains Mono Variable, ui-monospace, monospace"
    fontSize: "0.8125rem"
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: "normal"
  caption:
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: "normal"
  overline:
    fontFamily: "JetBrains Mono Variable, ui-monospace, monospace"
    fontSize: "0.6875rem"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "0.18em"
rounded:
  sm: "4px"
  lg: "8px"
  xl: "12px"
  2xl: "16px"
  full: "9999px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "12px"
  lg: "16px"
  xl: "24px"
components:
  button-primary:
    backgroundColor: "{colors.signal}"
    textColor: "{colors.signal-ink}"
    typography: "{typography.overline}"
    rounded: "{rounded.lg}"
    padding: "12px 20px"
  button-primary-hover:
    backgroundColor: "{colors.signal-strong}"
    textColor: "{colors.signal-ink}"
  button-icon:
    backgroundColor: "{colors.surface-1}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
    padding: "12px"
  button-icon-active:
    backgroundColor: "{colors.signal}"
    textColor: "{colors.signal-ink}"
    rounded: "{rounded.lg}"
    padding: "12px"
  chip-preset:
    backgroundColor: "{colors.surface-1}"
    textColor: "{colors.ink-muted}"
    typography: "{typography.caption}"
    rounded: "{rounded.lg}"
    padding: "10px 12px"
  chip-preset-active:
    backgroundColor: "{colors.signal}"
    textColor: "{colors.signal-ink}"
    rounded: "{rounded.lg}"
    padding: "10px 12px"
  panel-chrome:
    backgroundColor: "{colors.surface-1}"
    textColor: "{colors.ink}"
    rounded: "{rounded.xl}"
    padding: "14px 16px"
  telemetry-pill:
    backgroundColor: "{colors.surface-1}"
    textColor: "{colors.ink-faint}"
    typography: "{typography.overline}"
    rounded: "{rounded.full}"
    padding: "6px 16px"
---

# Design System: geo-terrain-3d

## 1. Overview

**Creative North Star: "The Cartographer's Instrument"**

This is a precision mapping console, not an app with a map in it. The entire surface is a 3D terrain scene; every piece of interface is a calibrated readout floating over that scene, the way instrument glass floats over a cockpit window. The dark, cool slate is the night sky of a field station; a single warm sodium lamp lights the live values. The system earns its technical character through accuracy and restraint, never through effects: monospaced tabular numbers, terse tracked labels, and a chrome that recedes the instant the terrain has something to show.

Density is deliberate but never crowded. Panels are sized to their content and anchored to corners, leaving the center of the view clear for the terrain. The accent appears on a fraction of any screen, so when it lights up (an active preset, a live coordinate, the search action) the eye goes straight to it. The reviewer judging this build should feel the quiet trust of a well-made instrument: it holds up under close inspection because every value, control, and label is doing a job.

This system explicitly rejects the generic SaaS dashboard (card-grid clutter, hero-metric template, decorative gradients), the gaming/sci-fi HUD (neon, cyber frames, glow), the corporate GIS tool (dense gray toolbars, enterprise chrome), and the consumer map app (heavy pins, rounded blue buttons, playful color, bottom sheets).

**Key Characteristics:**
- Floating glass instruments over a full-bleed 3D terrain canvas.
- Cool slate-blue neutrals (hue 255), one warm sodium accent, one demoted terrain green.
- Monospaced, tabular, tracked-uppercase telemetry as the dominant text texture.
- Corner-anchored HUD that keeps the view's center clear.
- Restraint as the proof of craft: hierarchy and spacing carry the weight, not borders or boxes.

## 2. Colors

A cool slate-blue field of neutrals lit by a single warm sodium accent, with one green reserved strictly for terrain meaning. Strategy is **Restrained**: tinted neutrals plus one accent held to a small fraction of the surface.

### Primary
- **Sodium Vapor** (`oklch(0.81 0.15 70)`): The one voice. Active states, the search call-to-action, and every live value (area readout, coordinates, zoom). Its warmth against the cool slate is what makes "this is live / this matters" legible at a glance.
- **Sodium Vapor Strong** (`oklch(0.86 0.16 72)`): Hover-only brightening of the primary action. Never a resting color.
- **Sodium Ink** (`oklch(0.21 0.04 65)`): The dark text/icon color that sits *on* a sodium fill (active chips, the search button), tinted warm so it belongs to the accent family rather than reading as pure black-on-amber.

### Secondary
- **Topographic Green** (`oklch(0.82 0.13 158)`): Demoted on purpose. Used only for terrain semantics: the AI terrain-type indicator and its loading pulse. It is never an accent, never decorative, never a second call-to-action.

### Neutral
Cartograph Slate, a cool blue-slate ramp (hue ~255) running dark to light. No `#000`, no `#fff`; every step is tinted toward the brand hue.
- **Base** (`oklch(0.15 0.012 255)`): The deepest slate. App background behind the 3D scene, and the bottom atmospheric fade.
- **Surface 1** (`oklch(0.21 0.014 255)`): Always-present chrome. The glass HUD panels, search bar, preset rail (used at ~50-70% alpha over blur).
- **Surface 2** (`oklch(0.27 0.016 255)`): Transient overlays. The settings drawer, the map popover, hover lift on toggles (used at ~85-90% alpha over blur).
- **Line** (`oklch(0.4 0.015 255)`): Borders on transient/elevated surfaces (drawer edge, map popover).
- **Line Soft** (`oklch(0.32 0.012 255)`): The default hairline. Resting panel borders, dividers, the range track.
- **Ink** (`oklch(0.97 0.005 255)`): Primary text and active icons.
- **Ink Muted** (`oklch(0.74 0.01 255)`): Secondary text, resting preset labels, spec values.
- **Ink Faint** (`oklch(0.56 0.012 255)`): Overline labels, passive telemetry, captions, placeholder-weight text.

### Named Rules
**The One Voice Rule.** Sodium Vapor appears on no more than ~10% of any screen. Active state, live value, primary action, nothing else. Its rarity is the entire point; spend it anywhere decorative and the instrument loses its only emphasis. *Audit: if a screenshot reads more amber than slate, the rule is already broken.*

**The Demoted Green Rule.** Topographic Green carries terrain meaning only. It is forbidden as a UI accent, a success toast color, or a second highlight. If something green is not *about the land*, it is wrong. *Audit: find every green pixel; if one is not reporting terrain, delete it.*

**The Tinted Neutral Rule.** Never `#000` or `#fff`. Every neutral carries hue 255 at chroma 0.005-0.016. Pure gray reads as a different, colder product. *Audit: drop any neutral into a color picker; hue 0 or chroma 0 means it is wrong.*

## 3. Typography

**Display / Body Font:** Inter (with ui-sans-serif, system-ui fallback)
**Label / Mono Font:** JetBrains Mono Variable (with ui-monospace, SFMono-Regular fallback)

**Character:** Inter handles the few headline moments and prose; JetBrains Mono carries the instrument's true voice. Numbers, coordinates, units, and tracked-uppercase labels are all monospaced and tabular, so a console of changing values stays mechanically still. The pairing reads as a calibrated readout, not a marketing page.

### Hierarchy
- **H1** (Inter, 700, 1.5rem, line-height 1.05, -0.02em): The single live headline value, the km area figure, set with the accent and tabular numerals. The scale is fixed rem, not fluid; this is an instrument readout, not a marketing hero.
- **H2** (Inter, 700, 1.25rem, line-height 1.15, -0.01em): Section titles inside overlays (the Configuration drawer heading).
- **Body** (Inter, 400-600, 0.875rem, line-height 1.5): The rare sentence of explanatory or empty-state copy. Cap at 65-75ch.
- **Label** (JetBrains Mono, 500, 0.8125rem, line-height 1.2): Control values and input fields. Coordinate and zoom values, always tabular-nums.
- **Caption** (Inter/Mono, 0.75rem, line-height 1.4): Helper text, preset names, spec rows.
- **Overline** (JetBrains Mono, 400-600, 0.6875rem, line-height 1, **0.18em, uppercase**): The signature label texture. Every field heading, telemetry tag, and section marker ("CURRENT RENDERING AREA", "LOCATION ANALYSIS", "Z 12").

### Named Rules
**The Tabular Number Rule.** Every numeric value (area, coordinates, zoom, specs) uses `tabular-nums`. Live values must not reflow or jitter as digits change; an instrument that twitches reads as cheap. *Audit: pan the map; if the area readout changes width as digits roll, tabular-nums is missing.*

**The Tracked Label Rule.** Field and section labels are monospaced, uppercase, and tracked to 0.18em. This is the console's accent texture; prose-case labels break the instrument character. *Audit: if a field label is sentence-case or set in Inter, it is not wearing the console texture.*

## 4. Elevation

Surfaces are **flat by default and lifted only by glass**. There is no decorative shadow vocabulary; depth comes from a panel separating itself from the live 3D scene behind it. Two shadow tokens exist, and both serve that separation: a tight resting shadow for always-present chrome, and a deeper one for transient overlays that must sit clearly above everything.

### Shadow Vocabulary
- **Chrome lift** (`box-shadow: 0 1px 2px oklch(0.1 0.02 255 / 0.4), 0 6px 20px oklch(0.08 0.02 255 / 0.3)`): Resting elevation for HUD panels, search bar, and toggles. Just enough to read as glass over terrain.
- **Overlay lift** (`box-shadow: 0 12px 48px oklch(0.06 0.02 255 / 0.55)`): Transient surfaces that own the screen while open: the settings drawer and the map popover.

### Named Rules
**The Glass-Over-Terrain Rule.** `backdrop-blur` is permitted *only* because these panels float over a live 3D scene and must let terrain read faintly through them. It is the one justified use of glassmorphism in this system. Anywhere a flat surface would do (a settings list row, a divider, a spec table), blur is forbidden. Glass is a response to the 3D canvas, never a default surface treatment. *Audit: if a blurred panel sits over a solid surface instead of the terrain canvas, the blur is decorative and must go.*

**The Flat-At-Rest Rule.** Shadows exist to separate floating instruments from the terrain, not to decorate. No inner shadows, no stacked drop shadows, no glow. *Audit: a resting surface carrying more than the two sanctioned shadows is over-lifted.*

## 5. Components

### Buttons
- **Shape:** Gently squared (8px radius, `rounded-lg`). Icon-only chrome toggles share the same radius.
- **Primary (search action):** Sodium Vapor fill, Sodium Ink text, overline-tracked uppercase label with a 14px leading icon, padding 12px 20px.
- **Hover / Focus:** Background brightens to Sodium Vapor Strong; `active:scale-95` press feedback; the global sodium-tinted `:focus-visible` ring (2px, 2px offset).
- **Icon (chrome toggle):** Glass Surface-1 panel, Ink icon, 12px padding. When toggled on it flips to a Sodium Vapor fill with Sodium Ink icon and an `aria-pressed` state, so active toggles read as lit instruments.

### Chips (destination presets)
- **Style:** Glass Surface-1 at ~60% over blur, Line Soft hairline border, Ink Muted caption label with a 14px leading icon, 8px radius.
- **State:** Selected chips take a full Sodium Vapor fill with Sodium Ink text and border; unselected lift to Surface-2 and Ink on hover. Selection is mirrored in `aria-pressed`. On mobile the rail becomes a horizontal scroll strip with a hidden scrollbar.

### Cards / Panels (the floating HUD)
- **Corner Style:** 12px (`rounded-xl`) for chrome panels; 16px (`rounded-2xl`) for the map popover.
- **Background:** Surface-1 at ~50-70% alpha over `backdrop-blur-md` (chrome) or Surface-2 at ~85-90% over `backdrop-blur-xl` (overlays).
- **Shadow Strategy:** Chrome lift for resting panels, Overlay lift for the drawer and popover. See Elevation.
- **Border:** Line Soft hairline (chrome), Line (overlays). Full borders only, never a colored side-stripe.
- **Internal Padding:** 14-16px for compact readouts, 24-32px for the settings drawer. Vary padding by panel role; do not pad everything identically.

### Inputs / Fields
- **Style:** Transparent background inside a glass panel, monospaced label-size text in Sodium Vapor with tabular numerals, divided by a Line Soft vertical rule (the Lat/Lon pair shares one panel).
- **Focus:** The global sodium `:focus-visible` ring; no separate glow.
- **Range (zoom):** 4px Line Soft track, a Sodium Vapor circular thumb ringed in Base, `active:scale-110` on grab.

### Navigation
- **Style:** A labeled "Destinations" rail of preset chips, vertical on desktop and a horizontal scroll strip on mobile, introduced by a tracked-uppercase overline. Items animate in with a staggered slide (disabled under reduced motion). Active state is the Sodium Vapor fill described under Chips.

### Info / Empty State
The "MapTiler integration ready" panel shown when no API key is present. A centered glass chrome panel (max-width ~28rem) leading with a single sodium Info icon, a Body-weight headline, and a Caption line in Ink Muted where the env var name (`VITE_MAPTILER_API_KEY`) is set in Sodium Vapor monospace. It states what is missing and the one action to resolve it, never apologizes, never blocks the view. This is the template for every empty/onboarding state: one icon, one sentence of what, one sentence of how.

### Telemetry Pill (signature component)
A pill-shaped (`rounded-full`) Surface-1 strip of passive, monospaced, tracked-uppercase readouts (zoom level, resolution, source format) anchored to the HUD floor. Ink Faint text, a single sodium icon for the live zoom value. It is read-only instrument labeling, the console's status line.

## 6. Do's and Don'ts

### Do:
- **Do** keep Sodium Vapor on ≤10% of any screen: active state, live value, primary action only (the One Voice Rule).
- **Do** set every numeric value in monospaced `tabular-nums` so live readouts never reflow.
- **Do** track field and section labels in uppercase JetBrains Mono at 0.18em; this is the console's signature texture.
- **Do** tint every neutral toward hue 255 at chroma 0.005-0.016; never reach for pure gray.
- **Do** keep the view's center clear and anchor instruments to the corners; the terrain is the subject.
- **Do** carry the single sodium `:focus-visible` ring on every control, and collapse all motion under `prefers-reduced-motion`.
- **Do** use full borders, background tints, or leading icons for emphasis.

### Don't:
- **Don't** use `backdrop-blur` anywhere except panels floating over the 3D scene; flat surfaces stay flat (the Glass-Over-Terrain Rule).
- **Don't** spend Topographic Green on anything but terrain meaning; it is not a UI accent or a success color.
- **Don't** build a generic SaaS dashboard: no card-grid clutter, no hero-metric template, no decorative gradients, no glassmorphism-for-its-own-sake.
- **Don't** drift toward a gaming/sci-fi HUD: no neon, no angular cyber frames, no glow overload.
- **Don't** adopt corporate GIS chrome (dense gray toolbars, enterprise density) or consumer map-app chrome (heavy pins, rounded blue buttons, FABs, bottom sheets, playful color).
- **Don't** use a colored `border-left`/`border-right` stripe as an accent; use a full border or none.
- **Don't** apply gradient text (`background-clip: text`); emphasize with weight, size, or the sodium accent.
- **Don't** pad every panel identically; vary internal spacing by the panel's role and density.
