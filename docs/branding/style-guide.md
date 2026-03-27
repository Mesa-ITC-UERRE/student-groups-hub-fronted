# Student Groups Hub — Style Guide

Based on the official U-ERRE (Universidad Regiomontana) website branding.

---

## 1. Color Palette

### Primary Colors

| Name              | Hex       | Usage                                      |
| ----------------- | --------- | ------------------------------------------ |
| U-ERRE Purple     | `#5B21B6` | Primary brand color, buttons, links         |
| Purple Dark       | `#4C1D95` | Hover states, active elements               |
| Purple Light      | `#7C3AED` | Accents, gradients, highlights              |
| Purple Vivid      | `#8B5CF6` | Gradient endpoints, decorative elements     |

### Secondary Colors

| Name              | Hex       | Usage                                      |
| ----------------- | --------- | ------------------------------------------ |
| Deep Navy         | `#1E1B4B` | Dark backgrounds, footer                   |
| Dark Surface      | `#0F0A2A` | Footer background, dark sections           |
| Warm Gold         | `#F59E0B` | Accent highlights, badges, notifications   |

### Neutral Colors

| Name              | Hex       | Usage                                      |
| ----------------- | --------- | ------------------------------------------ |
| White             | `#FFFFFF` | Page background, card surfaces             |
| Light Gray        | `#F3F4F6` | Section backgrounds, alternating rows      |
| Medium Gray       | `#9CA3AF` | Secondary text, placeholders               |
| Dark Gray         | `#374151` | Body text                                  |
| Near Black        | `#111827` | Headings, primary text                     |

### Gradients

| Name              | Definition                                          | Usage                          |
| ----------------- | --------------------------------------------------- | ------------------------------ |
| Hero Gradient     | `linear-gradient(135deg, #4C1D95, #7C3AED, #8B5CF6)` | Hero banners, CTA sections   |
| Purple Fade       | `linear-gradient(180deg, #5B21B6 0%, #1E1B4B 100%)` | Section transitions           |
| CTA Gradient      | `linear-gradient(90deg, #5B21B6, #7C3AED)`          | Primary action buttons        |

---

## 2. Typography

### Font Families

| Role         | Font                     | Fallback                    |
| ------------ | ------------------------ | --------------------------- |
| Headings     | **Montserrat** (Bold)    | `sans-serif`                |
| Body         | **Open Sans** (Regular)  | `sans-serif`                |
| UI / Labels  | **Open Sans** (Semibold) | `sans-serif`                |

### Scale

| Level | Size      | Weight   | Line Height | Usage                        |
| ----- | --------- | -------- | ----------- | ---------------------------- |
| H1    | 2.5rem    | 700      | 1.2         | Page titles, hero headings   |
| H2    | 2rem      | 700      | 1.25        | Section headings             |
| H3    | 1.5rem    | 600      | 1.3         | Card titles, subsections     |
| H4    | 1.25rem   | 600      | 1.35        | Feature labels               |
| Body  | 1rem      | 400      | 1.6         | Paragraph text               |
| Small | 0.875rem  | 400      | 1.5         | Captions, metadata           |
| XS    | 0.75rem   | 500      | 1.4         | Badges, tags                 |

---

## 3. Spacing System

Based on a **4px base unit**:

| Token  | Value  | Usage                          |
| ------ | ------ | ------------------------------ |
| `xs`   | 4px    | Tight inner spacing            |
| `sm`   | 8px    | Icon-to-text gaps              |
| `md`   | 16px   | Component padding              |
| `lg`   | 24px   | Card padding, section gap      |
| `xl`   | 32px   | Between sections               |
| `2xl`  | 48px   | Major section spacing          |
| `3xl`  | 64px   | Hero/CTA vertical padding      |
| `4xl`  | 96px   | Page-level section separation  |

---

## 4. Border Radius

| Token     | Value  | Usage                          |
| --------- | ------ | ------------------------------ |
| `sm`      | 4px    | Tags, badges                   |
| `md`      | 8px    | Buttons, inputs                |
| `lg`      | 12px   | Cards, modals                  |
| `xl`      | 16px   | Feature cards, hero sections   |
| `full`    | 9999px | Avatars, round badges          |

---

## 5. Shadows

| Token     | Definition                                          | Usage                 |
| --------- | --------------------------------------------------- | --------------------- |
| `sm`      | `0 1px 2px rgba(0, 0, 0, 0.05)`                    | Subtle elevation      |
| `md`      | `0 4px 6px rgba(0, 0, 0, 0.07)`                    | Cards, dropdowns      |
| `lg`      | `0 10px 15px rgba(0, 0, 0, 0.1)`                   | Modals, popovers      |
| `purple`  | `0 4px 14px rgba(91, 33, 182, 0.3)`                | Purple CTA buttons    |

---

## 6. Components

### Buttons

| Variant     | Background             | Text      | Border         | Usage                   |
| ----------- | ---------------------- | --------- | -------------- | ----------------------- |
| Primary     | `#5B21B6`              | `#FFFFFF` | none           | Main actions            |
| Secondary   | `transparent`          | `#5B21B6` | 2px `#5B21B6`  | Secondary actions       |
| Ghost       | `transparent`          | `#5B21B6` | none           | Tertiary, nav links     |
| Accent      | `#F59E0B`              | `#111827` | none           | Urgent CTAs, highlights |
| Dark        | `#1E1B4B`              | `#FFFFFF` | none           | Footer, dark sections   |

**Button states:**
- Hover: darken background 10%, add `shadow-purple`
- Active: darken background 15%
- Disabled: 50% opacity, `cursor: not-allowed`
- Border radius: `md` (8px)
- Padding: `12px 24px`

### Cards

- Background: `#FFFFFF`
- Border: `1px solid #E5E7EB`
- Border radius: `lg` (12px)
- Shadow: `md`
- Padding: `lg` (24px)
- Hover: elevate to `shadow-lg`, slight scale (`transform: scale(1.02)`)

### Navigation Bar

- Background: `#FFFFFF` (light) / `#1E1B4B` (dark/scroll)
- Height: 64px
- Logo: U-ERRE logo left-aligned
- Links: `Dark Gray` default, `U-ERRE Purple` on hover/active
- CTA button in nav: Primary variant

### Stats / Counters

- Large number: H2 size, `U-ERRE Purple` color, bold
- Label below: `Small` size, `Medium Gray`
- Background: `Deep Navy` with purple gradient overlay
- Text color on dark: `#FFFFFF`

---

## 7. Iconography

- Style: **Outlined** icons, 1.5px stroke
- Size: 20px (inline), 24px (standalone), 32px (feature)
- Color: inherits from text color or `U-ERRE Purple` for emphasis
- Recommended library: [Lucide Icons](https://lucide.dev/) or [Heroicons](https://heroicons.com/)

---

## 8. Imagery

### Photography

- Focus on **student life**: collaboration, campus, events, groups
- Warm and vibrant tones
- Purple overlay/duotone allowed on hero images
- Aspect ratios: 16:9 (hero/banner), 4:3 (cards), 1:1 (avatars)

### Overlays

- Hero images use a semi-transparent purple gradient overlay: `rgba(91, 33, 182, 0.6)` to `rgba(76, 29, 149, 0.8)`
- Decorative wave/mountain shapes in white as section dividers (SVG)

---

## 9. Layout

### Grid

- Max content width: **1200px**, centered
- Columns: 12-column grid
- Gutter: 24px
- Breakpoints:

| Name   | Min Width | Columns | Usage                  |
| ------ | --------- | ------- | ---------------------- |
| `sm`   | 640px     | 1       | Mobile                 |
| `md`   | 768px     | 2       | Tablet                 |
| `lg`   | 1024px    | 3       | Desktop                |
| `xl`   | 1280px    | 4       | Wide desktop           |

### Section Patterns (from U-ERRE website)

1. **Hero Section** — full-width purple gradient with overlay image, centered heading + CTA
2. **Feature Grid** — 3-4 column card layout on light gray background
3. **Stats Band** — dark navy band with purple accents, centered counters
4. **Testimonial / Profile Cards** — image + text, side-by-side or grid
5. **CTA Banner** — purple gradient background, white text, centered button
6. **Footer** — dark navy, multi-column links, social icons

---

## 10. Application to Student Groups Hub

### Adapting the Brand

Since this project is **for students, by students**, the tone should be:
- Slightly more casual than the main U-ERRE website
- More emphasis on event imagery and social elements
- Use the purple palette consistently but allow warm accent colors for group-specific themes

### Key UI Patterns for the Portal

| Pattern            | Description                                              |
| ------------------ | -------------------------------------------------------- |
| Group Cards        | Photo + group name + member count + category tag         |
| Event Cards        | Date badge (gold accent) + title + location + RSVP CTA   |
| Profile Avatars    | Circular, 40-48px, with purple border for group leaders  |
| Activity Feed      | Timeline style, purple accent line, card-per-event       |
| Category Tags      | Pill-shaped, light purple bg (`#EDE9FE`), purple text    |
| Notification Badge | Gold circle with white number                            |

---

## 11. Do's and Don'ts

### Do
- Use the purple gradient for hero sections and primary CTAs
- Maintain generous whitespace between sections
- Use warm, candid student photography
- Keep the UI clean and card-based
- Ensure accessible contrast ratios (WCAG AA minimum)

### Don't
- Use more than 2 accent colors alongside the purple palette
- Place text over images without an overlay
- Use pure black (`#000000`) for text — use `Near Black` instead
- Mix rounded and sharp corners within the same component group
- Override the U-ERRE purple with arbitrary brand colors
