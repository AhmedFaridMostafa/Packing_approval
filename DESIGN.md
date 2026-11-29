---
name: Packing Approval
description: A calm, precise bilingual (AR/EN) logistics system for managing and auditing packing guidelines per destination country. Product identity colors come from the site logo (kraft box + green approval check).
colors:
  primary: "#4c9f68"
  primary-hover: "#3b7f52"
  primary-light: "#e9f4ec"
  primary-container: "#35915b"
  on-primary: "#14231a"
  secondary: "#c8a886"
  tertiary: "#8a6845"
  tertiary-container: "#b08d64"
  background: "#faf6f0"
  surface: "#ffffff"
  foreground: "#3e382e"
  on-surface-variant: "#6e6455"
  muted: "#f1ece4"
  muted-foreground: "#8a8073"
  border: "#e5ded2"
  success: "#4c9f68"
  warning: "#d97706"
  error: "#dc2626"
  badge-admin: "#f59e0b"
  badge-user: "#8a8073"
typography:
  display:
    fontFamily: "Sora, DM Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "48px"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "Sora, DM Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "24px"
    fontWeight: 600
    lineHeight: 1.3
  title:
    fontFamily: "DM Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "18px"
    fontWeight: 500
    lineHeight: 1.4
  body:
    fontFamily: "DM Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "DM Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "12px"
    fontWeight: 600
    lineHeight: 1.4
    letterSpacing: "0.08em"
  arabic:
    fontFamily: "Cairo, DM Sans, ui-sans-serif, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.7
  mono:
    fontFamily: "JetBrains Mono, ui-monospace, monospace"
    fontSize: "13px"
    fontWeight: 400
    lineHeight: 1.5
rounded:
  sm: "4px"
  md: "8px"
  lg: "12px"
  xl: "16px"
  "2xl": "24px"
  full: "9999px"
spacing:
  base: "8px"
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "24px"
  section: "48px"
  section-lg: "96px"
  container-max: "1280px"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.xl}"
    padding: "14px 28px"
  button-primary-hover:
    backgroundColor: "{colors.primary-hover}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.xl}"
    padding: "14px 28px"
  button-outline:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.foreground}"
    rounded: "{rounded.xl}"
    padding: "14px 28px"
  input-default:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.foreground}"
    rounded: "{rounded.lg}"
    height: "32px"
    padding: "4px 10px"
  card-default:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.foreground}"
    rounded: "{rounded.xl}"
    padding: "16px"
  badge-default:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.full}"
    padding: "2px 8px"
---

# Design System: Packing Approval

## Overview

**Creative North Star: "The Calm Control Room"**

Packing Approval looks like the operations desk of a trusted logistics company: precise, uncluttered, and quietly confident. The color system is taken directly from the product identity — the site logo's **kraft cardboard box** and its **green approval check** — rendered as a Material 3 scheme: Approval Green as the single authority color over warm-paper surfaces, with Espresso ink for text. Generous whitespace and an 8px spatial grid do the organizing so decoration never has to. Every screen answers two questions fast: what is the current approved packing rule, and who changed it last.

The system is bilingual at the root, not as an afterthought: Arabic renders in Cairo with full RTL, English in DM Sans, headings in Sora. Dark mode is a **required**, first-class theme with its own warm token overrides, and reduced-motion preferences are respected globally.

**Key Characteristics:**
- Approval Green primary (#4c9f68 — the logo's check) used sparingly as the single voice of authority; Deep Kraft tertiary reserved for warnings/accents
- Brand lockup: `public/site-logo.png` + wordmark "Packing Approval" (Arabic: "موافقة التعبئة") — always logo and wordmark together in header and footer; never "Packing Way"/"PackingWays"
- Flat surfaces with hairline rings; shadows appear only as a response to interaction (hover lift, focus)
- 8px base grid; containers capped at 1280px with 24px side padding
- Sora for headings, DM Sans for body, Cairo for Arabic, JetBrains Mono for technical/code text
- Tactile, confident controls: rounded-xl buttons with press-down active states, cards that lift on hover

## Colors

The palette comes from the product identity (site logo): **Approval Green** is the brand and action color, **Kraft** tan is the warm neutral family, and **Espresso** is the ink. Status colors (success/warning/error) exist for history badges and alerts; success shares the brand green.

### Primary
- **Approval Green** (#4c9f68): the brand and action color — the same green as the logo's approval check. Used for primary buttons (with espresso ink text, mirroring the dark check on green), active nav states, focus rings, hero accent text. Its rarity on screen is its power.
- **Green Hover** (#3b7f52): hover state for all primary surfaces.
- **Green Mist** (#e9f4ec): light green tint used as accent/soft background (eyebrow pills, active sidebar item, hero gradient end).
- **Green Container** (#35915b): deeper container tone for focus ring and chart start.

### Secondary
- **Kraft** (#c8a886): the cardboard tan — secondary surfaces, quiet fills; text on it is Espresso.

### Tertiary
- **Deep Kraft** (#8a6845): the dark cardboard-brown counterpoint — tertiary container #b08d64; used for highlights that must not read as "primary action."

### Neutral
- **Warm Paper** (#faf6f0): the page background — a kraft-tinted paper, light mode only.
- **Pure White** (#ffffff): cards, surfaces, popovers.
- **Espresso** (#3e382e): primary text (on-surface) — the logo's dark outline brown.
- **Espresso Soft** (#6e6455): secondary text (on-surface-variant).
- **Cream Mist** (#f1ece4) / **Warm Gray** (#8a8073): muted surfaces and muted text.
- **Hairline** (#e5ded2): borders and input strokes.
- **Status**: Success = Approval Green #4c9f68, Warning amber #d97706, Error red #dc2626 — each with a light tint for badge backgrounds. Role badges: amber #f59e0b (admin), warm gray #8a8073 (user).

### Named Rules
**The One Voice Rule.** Approval Green is the only action color. It appears on at most one primary element per viewport; everything else stays neutral until hovered.
**The Warm Paper Field Rule.** The page background is always Warm Paper (#faf6f0) in light mode and warm near-black (#171310) in dark mode — never pure white behind white cards.

## Typography

**Display Font:** Sora (headings, stat numbers) — geometric, confident, slightly technical.
**Body Font:** DM Sans (UI, body, tables) — neutral and highly legible at small sizes.
**Arabic Font:** Cairo — swapped in for the whole document when `dir="rtl"`; body line-height loosens to 1.7 for Arabic readability.
**Mono Font:** JetBrains Mono — code, IDs, technical values (13px).

**Character:** Sora gives headings the weight of a control-room display; DM Sans keeps dense admin tables readable; the pairing says "serious tool," not "marketing site."

### Hierarchy
- **Display** (Sora Bold, 48px desktop / 32px mobile, line-height 1.1, tracking -0.02em): hero H1 only.
- **Headline** (Sora SemiBold, 24px, line-height 1.3): section titles.
- **Title** (DM Sans Medium, 18px, line-height 1.4): card titles.
- **Body** (DM Sans Regular, 16px, line-height 1.6): paragraphs, descriptions — max ~65ch (max-w-xl on hero).
- **Table cell** (DM Sans Regular, 14px, line-height 1.5): admin tables.
- **Label / eyebrow** (DM Sans SemiBold, 12px, line-height 1.4, letter-spacing 0.08em, uppercase): tagline pills, captions, badges.
- **Arabic body** (Cairo Regular, 16px, line-height 1.7).

### Named Rules
**The Sora Ceiling Rule.** Sora never appears below 24px — small text is always DM Sans (or Cairo in Arabic), keeping headings unmistakably headings.

## Layout

- **Container:** `.section-container` — max-width 1280px, centered, 24px side padding (`px-6`).
- **Spatial rhythm:** everything sits on an 8px grid (4 / 8 / 16 / 24px gaps). Vertical section padding is 48px, scaling to 96px for major page sections; the hero uses 96–144px (`py-24 md:py-32 lg:py-36`).
- **App shell:** public pages are a simple `min-h-screen` column — Header, `flex-1` main, Footer. The admin shell uses a 240px sidebar (64px when collapsed).
- **Responsive:** mobile-first; hero H1 steps 32px → 48px at `md`; grids collapse to single column; the sticky category nav scrolls horizontally instead of wrapping (`scrollbar-hide`).
- **RTL:** layout mirrors automatically via `dir="rtl"`; directional icons flip with `.rtl-flip`.

## Elevation & Depth

The system is **flat with tonal layering**: surfaces are distinguished by background color (Warm Paper page, white cards, cream muted strips) plus a hairline `ring-1 ring-foreground/10` on cards — not by drop shadows at rest. Shadows appear only as a *response to state*: the `card-hover` lift (`hover:-translate-y-1 hover:shadow-md`), hero CTAs (`shadow-md` → `hover:shadow-lg`), and dialog/sheet overlays.

### Shadow Vocabulary
- **sm** (`0 1px 2px rgba(0,0,0,0.05)`): subtle resting lift on small elements.
- **md** (`0 4px 6px -1px rgba(0,0,0,0.1)`): card hover lift, primary CTA at rest.
- **lg** (`0 10px 15px -3px rgba(0,0,0,0.1)`): primary CTA hover.
- **xl** (`0 20px 25px -5px rgba(0,0,0,0.1)`): dialogs, sheets, overlays.

### Named Rules
**The Flat-By-Default Rule.** Surfaces are flat at rest. A shadow means something is being hovered, focused, or lifted — never decoration.

## Shapes

- **Radius scale:** 4px (sm) → 8px (md, inputs) → 12px (lg, default buttons) → 16px (xl, cards and hero CTAs) → 24px (2xl, large containers only) → full 9999px (pills, badges, avatars, the hero tagline).
- **Form language:** softly rounded rectangles everywhere — no sharp corners in the UI. Badges are always full pills (`rounded-4xl`/full). Cards round only their outer corners; images inside inherit the card's top/bottom radius.
- **Recurring silhouette:** the eyebrow pill (dot + uppercase label, fully rounded) is the signature marker of section intros.

## Components

### Buttons
- **Shape:** rounded-lg (12px) for the compact default (h-32px); rounded-xl (16px) for large CTAs.
- **Primary:** Approval Green bg, espresso-ink text, semibold 14px; hover → Green Hover (#3b7f52) with slight lift (`-translate-y-0.5`) on CTAs; active presses down (`translate-y-px`). Focus: 3px ring at 50% opacity.
- **Outline:** white/card bg, hairline border, espresso text; hover → Green Mist bg, dark-green text.
- **Ghost / Destructive / Link:** ghost hovers to muted; destructive is a 10%-opacity red wash; link is underlined green text.
- **Sizes:** xs (24px) → sm (28px) → default (32px) → lg (36px) → icon-only squares.

### Badges & Action Pills
- Default badge: green bg, espresso-ink text, full pill, 12px medium.
- History action pills: tinted backgrounds with matching text and 20% border — green for create, amber for update, red for delete.
- Role badges: amber for admin, warm gray for user.

### Cards / Containers
- **Corner style:** rounded-xl (16px), overflow hidden so images clip to the card.
- **Background:** white on Warm Paper; hairline ring instead of border shadow.
- **Structure:** header (grid, title + optional action), content (16px side padding), footer strip (`bg-muted/50`, top border) when present.
- **Hover:** `.card-hover` lifts 4px with shadow-md over 300ms.
- **Feature cards:** decorative blurred blob (`feature-blob`) that scales 1.5× on group hover.

### Inputs / Fields
- **Style:** 32px height, rounded-lg (8px), 1px border in Hairline, transparent/white bg; placeholder in Warm Gray.
- **Focus:** border shifts to ring color with a 3px 50% ring glow.
- **Error:** destructive border + red ring; disabled: 50% opacity, muted bg.

### Navigation
- **Public header brand lockup:** the logo image (`public/site-logo.png`) paired with the wordmark **"Packing Approval"** (Arabic: **"موافقة التعبئة"**) — never icon-only, never text-only. Then nav links + language switcher + theme toggle + avatar dropdown; mobile menu collapses behind a hamburger.
- **Footer brand lockup:** same logo + wordmark, with a **dynamic copyright year** (`© {year}`), and no "All systems operational" status claim.
- **Sticky category nav** (region pages): sticky top bar, card bg with backdrop blur, horizontally scrollable pills, hairline bottom border.
- **Admin sidebar:** 240px (64px collapsed), cream bg, green active item on Green Mist bg (`.sidebar-active`), sectioned nav with icons.

### Signature Component
- **Hero:** full-width gradient band (135deg, surface → Green Mist) with centered eyebrow pill (pulsing green dot), Sora display H1 with the second line in green, body copy, and two CTAs (primary + outline).

## Do's and Don'ts

### Do:
- **Do** use Approval Green (#4c9f68) as the single action color, at most one primary action per viewport.
- **Do** keep the page background Warm Paper (#faf6f0) in light mode; put white only inside cards/surfaces.
- **Do** build on the 8px grid and cap content at 1280px with 24px side padding.
- **Do** use Sora for anything 24px and up, DM Sans below, Cairo for all Arabic text with line-height 1.7.
- **Do** let shadows signal interaction only — hover lifts, focus rings, overlays.
- **Do** use full pills for badges and eyebrows; rounded-xl (16px) for cards and large buttons.
- **Do** mirror everything for RTL Arabic and respect `prefers-reduced-motion`.
- **Do** pair the logo image with the "Packing Approval" / "موافقة التعبئة" wordmark in header and footer.

### Don't:
- **Don't** introduce a second accent color for actions — green owns "click me," Deep Kraft is not an action color.
- **Don't** put drop shadows on resting cards or surfaces.
- **Don't** use Sora below 24px, and don't mix Arabic text into a DM Sans line — Cairo takes over the whole document in RTL.
- **Don't** use sharp corners on interactive elements; the minimum radius for buttons/inputs is 8px.
- **Don't** use `rounded-2xl` (24px) on cards — cards are `rounded-xl` (16px); 2xl is reserved for large containers only.
- **Don't** render the brand icon-only or text-only, and never use "Packing Way" / "PackingWays" — the only brand strings are "Packing Approval" and "موافقة التعبئة".
- **Don't** claim "All systems operational" or any status the app cannot back — the footer shows a dynamic year and real links only.
- **Don't** hardcode hex values in components — always go through the CSS variable tokens (`bg-primary`, `text-on-surface`, etc.).
