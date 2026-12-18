---
name: "Agents Atlas"
description: "Editorial-meets-documentation dark design system for Agents Atlas, an educational platform on AI agent engineering."
---

## Overview

Agents Atlas is a technical knowledge hub for developers learning the AI agent ecosystem—combining the typographic authority of a technology editorial publication with the clarity and precision of modern developer documentation. The interface is calm, structured, and intentionally restrained: deep charcoal-navy surfaces, generous negative space, crisp 1px borders, and desaturated steel-blue accents that guide attention without visual noise.

### Do's and Don'ts
- **Do** preserve deep charcoal-navy surfaces (`#0B0F16` base, `#111824` secondary, `#151E2B` cards) with crisp `1px` borders (`#273243`).
- **Do** use desaturated steel blue (`#668BBE` and `#405F89`) sparingly for primary actions, active states, and technical diagram nodes.
- **Do** rely on whitespace, typographic hierarchy, and clean grid alignment rather than decorative badges or heavy shadows.
- **Don't** use neon colors, purples, fluorescent greens, intense gradients, or gradient text (`bg-clip-text`).
- **Don't** use exaggerated glassmorphism (`backdrop-blur`), glowing blobs, 3D effects, photos, or generic robot/AI illustrations.
- **Don't** include SaaS commercial chrome (pricing, sign-up, login buttons, or marketing hype copy).

## Colors

The palette is anchored in a dark charcoal-navy canvas (`#0B0F16`) with stepped surface elevation (`#111824` and `#151E2B`) and desaturated steel-blue accents (`#668BBE`, `#405F89`). Text uses soft off-white (`#E8ECF2`) for primary reading and cool neutral gray (`#929BA9`) for secondary metadata.

```yaml
colors:
  primary: "#668BBE"
  on-primary: "#0B0F16"
  primary-container: "#1F4877"
  on-primary-container: "#D4E3FF"
  secondary: "#405F89"
  on-secondary: "#E8ECF2"
  surface: "#0B0F16"
  surface-container-low: "#111824"
  surface-container: "#151E2B"
  surface-container-high: "#1C2738"
  on-surface: "#E8ECF2"
  on-surface-variant: "#929BA9"
  outline: "#546071"
  outline-variant: "#273243"
  error: "#FF897D"
  on-error: "#410002"
```

## Typography

A three-font editorial and technical pairing: **Bitter** brings crisp, authoritative editorial presence to display headlines and section titles; **Instrument Sans** delivers clean, neutral legibility for body prose, navigation, and UI controls; **Source Code Pro** anchors technical eyebrows, numerical indices, and protocol identifiers.

```yaml
typography:
  display-lg:
    fontFamily: "Bitter"
    fontSize: 44px
    fontWeight: 600
    lineHeight: 50px
    letterSpacing: -0.5px
  display-lg-mobile:
    fontFamily: "Bitter"
    fontSize: 32px
    fontWeight: 600
    lineHeight: 38px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "Bitter"
    fontSize: 32px
    fontWeight: 600
    lineHeight: 40px
    letterSpacing: -0.25px
  headline-md:
    fontFamily: "Bitter"
    fontSize: 24px
    fontWeight: 600
    lineHeight: 32px
    letterSpacing: 0px
  title-lg:
    fontFamily: "Instrument Sans"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: 0px
  title-md:
    fontFamily: "Instrument Sans"
    fontWeight: 600
    fontSize: 16px
    lineHeight: 24px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Instrument Sans"
    fontSize: 17px
    fontWeight: 400
    lineHeight: 28px
    letterSpacing: 0px
  body-md:
    fontFamily: "Instrument Sans"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Instrument Sans"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Instrument Sans"
    fontSize: 14px
    fontWeight: 500
    lineHeight: 20px
    letterSpacing: 0px
  label-md:
    fontFamily: "Instrument Sans"
    fontSize: 13px
    fontWeight: 500
    lineHeight: 18px
    letterSpacing: 0px
  label-sm:
    fontFamily: "Instrument Sans"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.25px
  mono-sm:
    fontFamily: "Source Code Pro"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.75px
```

## Layout & Spacing

Desktop-first 12-column centered container (`max-width: 1200px`) with generous horizontal margins (`24px` mobile, `48px` desktop) and spacious vertical section cadence (`64px`–`96px`). All spacing adheres to a strict 4px/8px grid.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section-sm: 48px
  section-md: 64px
  section-lg: 96px
  page-margin: 24px
```

## Elevation & Depth

Hierarchy is communicated through subtle tonal stepping (`#0B0F16` → `#111824` → `#151E2B`) and crisp `1px` hairline borders (`#273243`), rather than heavy drop shadows or blur effects. Hover states brighten borders slightly (`#3A475B`) and step surface fill gently.

## Shapes

Controlled, technical corner radii—crisp without feeling harsh. Buttons and inputs use `6px` (`DEFAULT`), cards use `8px` (`md`), and pills or status tags use `4px` (`sm`) or `9999px` (`full`).

```yaml
rounded:
  sm: 4px
  DEFAULT: 6px
  md: 8px
  lg: 12px
  full: 9999px
```

## Motion & Micro-interaction

Transitions are understated and immediate. Hovering links, cards, or buttons shifts border color, background fill, or icon position smoothly without layout shifts or looping animations.

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 220ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
```

## Voice & Content Strategy

- **Tone of voice:** Clear, authoritative, developer-first, and educational—never promotional or hyperbolic.
- **Capitalisation:** Sentence case for headlines, card titles, and buttons in Spanish; uppercase monospace tracking only for technical eyebrows (`THE AI AGENT ECOSYSTEM`).
- **Terminology:** Standardize technical terms in English where developers expect them (`AI Agents`, `AGENTS.md`, `Agent Skills`, `Model Context Protocol (MCP)`, `Hooks`, `Subagents`, `Harness Engineering`).
- **Button labels:** Direct action verbs (`Comienza a aprender`, `Explorar conceptos`, `Iniciar ruta`).

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Searchbar** → `@components/searchbar.html` — `searchbar-standard`, `searchbar-with-suggestions`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
