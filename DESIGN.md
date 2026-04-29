# Martin Design System

> *Forged in the Abyss. Sharpened by silence. Carried by the Knight.*

---

## 1. Visual Theme & Atmosphere

Martin is a design system born from two opposing philosophies unified into one: the radical minimalism of Ollama — where every pixel earns its place — and the dark, monumental world of Hollow Knight, where ancient stone, dim lanterns, and the faint glow of soul vessels define an entire aesthetic language.

Where Ollama softens everything into pills and pure white voids, Martin inverts and sharpens. The canvas is deep and dark. The geometry is angular and deliberate. The sole chromatic accent — a muted soul-purple — appears rarely, like a vessel filling with light in an otherwise silent ruin.

The brand name **Martin** carries the identity of a knight: disciplined, purposeful, undecorated. The design system reflects this. Every component is stripped to function. Nothing is added without reason.

**Key Characteristics:**
- Deep dark canvas — four surface stops from Void to Cavern, no light backgrounds ever
- Cinzel serif for all display, navigation, buttons, and labels — monumental, ancient, formal
- Inter for body copy — modern clarity beneath the armour
- JetBrains Mono for all code and terminal content — ritual language
- Sharp geometry exclusively — 0px radius on all interactive elements, 4px max on containers
- Soul Glow (`#9d7fd4`) as the sole chromatic accent — used sparingly and never decoratively
- Zero shadows — depth communicated through surface stops and 1px borders only
- Letter-spacing throughout Cinzel usage — the inscribed-in-stone feeling

---

## 2. Color Palette & Roles

### Surfaces (Dark to Light)

| Name | Hex | Role |
|------|-----|------|
| **Void** | `#0a0a0f` | Page background — the ground itself |
| **Abyss** | `#111118` | Cards, nav, panels — one step above the void |
| **Depths** | `#1a1a24` | Inputs, code blocks — inset / recessed elements |
| **Cavern** | `#242433` | Hover state — subtle reveal on interaction |

### Borders & Structural

| Name | Hex | Role |
|------|-----|------|
| **Stone** | `#2e2e3f` | Default border, dividers, container edges |
| **Ash** | `#4a4a62` | De-emphasis, decorative lines, metadata |

### Text Scale

| Name | Hex | Role |
|------|-----|------|
| **Pale White** | `#f5f5fa` | Headlines, primary emphasis |
| **Soul** | `#e8e8f0` | Primary body text |
| **Pale** | `#a8a8c0` | Body copy, card descriptions |
| **Mist** | `#6b6b8a` | Secondary text, placeholders |
| **Ash** | `#4a4a62` | Tertiary, metadata, captions |

### Accent (Chromatic)

| Name | Hex | Role |
|------|-----|------|
| **Soul Glow** | `#9d7fd4` | Primary accent — section labels, active states, CTA backgrounds, left-border card accents |
| **Dream** | `#c8b8e8` | Accent hover state — code text, links on hover |
| **Void Light** | `#5b4a8a` | Accent background fill — tag backgrounds, subtle glow surfaces |
| **Focus Ring** | `rgba(157, 127, 212, 0.35)` | Keyboard accessibility focus ring only |

### Semantic Notes
- **No gradients.** None. The flat surface philosophy is absolute.
- **No additional chromatic colors.** No blue, green, red, orange, or yellow in the UI. The soul-purple family is the only departure from the grayscale-dark base.
- **Soul Glow must feel earned.** Use it at most once per distinct section. If something glows, it matters.

---

## 3. Typography

### Font Stack

| Role | Font | Fallback |
|------|------|----------|
| **Display / UI** | `Cinzel` | `Georgia, 'Times New Roman', serif` |
| **Body** | `Inter` | `system-ui, -apple-system, sans-serif` |
| **Monospace** | `JetBrains Mono` | `'SFMono-Regular', Menlo, Monaco, Consolas, monospace` |

*Import via Google Fonts: `Cinzel` (weights 400, 500, 600), `Inter` (weights 300, 400, 500), `JetBrains Mono` (weights 400, 500).*

### Type Hierarchy

| Role | Font | Size | Weight | Line Height | Letter Spacing | Color |
|------|------|------|--------|-------------|----------------|-------|
| Display / Hero | Cinzel | 44px | 600 | 1.00 | 0.12em | Pale White `#f5f5fa` |
| Section Heading | Cinzel | 28px | 500 | 1.10 | 0.08em | Pale White `#f5f5fa` |
| Subheading | Cinzel | 17px | 400 | 1.20 | 0.10em | Pale `#a8a8c0` |
| Section Label | Cinzel | 10px | 500 | 1.00 | 0.22em | Soul Glow `#9d7fd4` |
| Body Large | Inter | 17px | 400 | 1.70 | normal | Pale `#a8a8c0` |
| Body | Inter | 15px | 400 | 1.70 | normal | Pale `#a8a8c0` |
| Caption / Meta | Inter | 12px | 400 | 1.50 | normal | Mist `#6b6b8a` |
| Button / Nav Link | Cinzel | 10–11px | 500 | 1.00 | 0.16–0.22em | Contextual |
| Code Body | JetBrains Mono | 13px | 400 | 1.70 | normal | Dream `#c8b8e8` |
| Code Caption | JetBrains Mono | 11px | 400 | 1.60 | normal | Mist `#6b6b8a` |

### Typography Principles

- **Cinzel carries the identity.** It is the brand voice — formal, inscribed, ancient. Use it for everything the user reads as a label, heading, button, or nav item.
- **Inter carries the content.** Legible, neutral, modern. Body copy only. Never use Inter for headings or labels.
- **Weight restraint: 400 and 500 only for Cinzel body/label use; 600 reserved for hero display.** Nothing heavier.
- **Letter-spacing is non-negotiable on Cinzel.** Minimum 0.08em at heading scale, 0.16em at label/button scale, 0.22em at the smallest caption scale. Tight Cinzel looks wrong — it needs air.
- **Sentence case always.** Cinzel already reads as formal — ALL CAPS is redundant and aggressive.
- **Monospace is ritual.** Code blocks and terminal commands are primary content, not decoration.

---

## 4. Border Radius System

Martin uses a **binary radius system** — sharper than Ollama's binary, with no pill shapes.

| Value | Name | Applied To |
|-------|------|------------|
| `0px` | **Blade** | All buttons, inputs, tags, badges, nav elements, modals |
| `4px` | **Stone** | Cards, panels, code blocks, containers |

**Never use** values between 4px and 9999px. Never use pill shapes (9999px). Knights do not carry rounded shields.

This sharpness is the most significant departure from Ollama and the most important rule to preserve. Softness belongs to other systems. Martin is angular.

---

## 5. Depth & Elevation

Martin uses **zero shadows.** All depth is communicated through background surface stops and 1px borders. This is the same philosophy as Ollama, applied to a dark-world palette.

| Level | Surface | Hex | Use Case |
|-------|---------|-----|----------|
| 0 — Void | Page background | `#0a0a0f` | The canvas |
| 1 — Abyss | Bordered `1px solid #2e2e3f` | `#111118` | Cards, nav, primary panels |
| 2 — Depths | Bordered `1px solid #2e2e3f` | `#1a1a24` | Inputs, code blocks, inset elements |
| 3 — Cavern | Bordered `1px solid #4a4a62` | `#242433` | Hover states, active backgrounds |

**Top accent line:** Navigation bars and hero sections may use a `2px solid #9d7fd4` top border as the sole decorative elevation signal. This is the only 2px border in the system.

**Left accent border on cards:** Cards may optionally carry a `2px solid #9d7fd4` left border to signal interactivity or emphasis. This is the card's way of glowing.

---

## 6. Component Specifications

### Navigation Bar

```
Background:     #111118 (Abyss)
Top border:     2px solid #9d7fd4 (Soul Glow)
Height:         52px
Padding:        0 1.5rem
Logo:           Cinzel · 16px · 600 · ls 0.14em · #f5f5fa + ⚔ icon
Nav links:      Cinzel · 10px · 500 · ls 0.18em · uppercase · #6b6b8a
Nav link hover: #a8a8c0
CTA button:     Soul button (see Buttons)
```

### Buttons

**Soul (Primary)**
```
Background:     #9d7fd4
Text:           #0a0a0f (Void)
Border:         1px solid #9d7fd4
Radius:         0px
Padding:        10px 28px
Font:           Cinzel · 11px · 500 · ls 0.16em · uppercase
Hover:          background #c8b8e8, border #c8b8e8
```

**Ghost (Secondary)**
```
Background:     transparent
Text:           #a8a8c0
Border:         1px solid #4a4a62
Radius:         0px
Padding:        10px 28px
Font:           Cinzel · 11px · 500 · ls 0.16em · uppercase
Hover:          border #9d7fd4, text #c8b8e8
```

**Void (Tertiary)**
```
Background:     #1a1a24
Text:           #6b6b8a
Border:         1px solid #2e2e3f
Radius:         0px
Padding:        10px 28px
Font:           Cinzel · 11px · 500 · ls 0.16em · uppercase
Hover:          border #4a4a62, text #a8a8c0
```

### Cards

```
Background:     #111118 (Abyss)
Border:         1px solid #2e2e3f (Stone)
Left accent:    2px solid #9d7fd4 (optional, for emphasis)
Radius:         4px (Stone)
Padding:        1.25rem 1.5rem
Title:          Cinzel · 13px · 500 · ls 0.10em · #f5f5fa
Body:           Inter · 13px · 400 · lh 1.6 · #6b6b8a
Hover:          background #1a1a24, border #4a4a62
Shadow:         none
```

### Inputs

```
Background:     #1a1a24 (Depths)
Border:         1px solid #4a4a62 (Ash)
Border-bottom:  2px solid #9d7fd4 (Soul Glow — the defining trait)
Radius:         0px
Padding:        10px 14px
Font:           Inter · 14px · 400 · #e8e8f0
Placeholder:    #6b6b8a (Mist)
Focus border:   1px solid #9d7fd4 all sides
Focus ring:     box-shadow: 0 0 0 3px rgba(157, 127, 212, 0.35)
```

### Tags & Badges

```
Font:           Cinzel · 9px · 500 · ls 0.18em · uppercase
Radius:         0px (blade sharp)
Padding:        4px 12px
Border:         1px solid (contextual)

Soul variant:   bg rgba(91,74,138,0.15) · border #5b4a8a · text #9d7fd4
Pale variant:   bg transparent · border #2e2e3f · text #a8a8c0
Dream variant:  bg rgba(200,184,232,0.06) · border rgba(200,184,232,0.3) · text #c8b8e8
```

### Code Blocks

```
Background:     #1a1a24 (Depths)
Border:         1px solid #2e2e3f (Stone)
Left accent:    2px solid #5b4a8a (Void Light)
Radius:         4px (Stone)
Padding:        1.25rem 1.5rem
Label:          Cinzel · 9px · ls 0.20em · uppercase · #4a4a62
Code font:      JetBrains Mono · 12px · 400 · lh 1.7 · #c8b8e8
Comments:       #4a4a62
Prompt symbol:  #9d7fd4
Shadow:         none
```

### Section Labels

```
Font:           Cinzel · 10px · 500 · ls 0.22em · uppercase
Color:          #9d7fd4 (Soul Glow)
Trailing line:  flex 1 · height 1px · gradient: #4a4a62 → transparent
Margin-bottom:  1rem
```

---

## 7. Spacing System

Base unit: **8px**

| Token | Value | Use |
|-------|-------|-----|
| `space-xs` | 4px | Internal gaps, icon margins |
| `space-sm` | 8px | Tight component padding |
| `space-md` | 12px | Default component gap |
| `space-lg` | 16px | Section sub-element spacing |
| `space-xl` | 24px | Card padding, section margins |
| `space-2xl` | 32px | Large component spacing |
| `space-3xl` | 48px | Section vertical breathing room |
| `space-4xl` | 80px | Page section gaps |
| `space-5xl` | 112px | Major page divisions |

**Button padding:** `10px 28px` — consistent across all button sizes.  
**Card padding:** `1.25rem 1.5rem` (20px 24px).  
**Nav height:** `52px`.

---

## 8. Layout Principles

### Container & Grid

- Max container width: **1024px**, centered
- Hero: single-column centered, with sigil above headline
- Feature sections: **2-column** (text left, visual right) — never more complex
- Card grids: `repeat(auto-fill, minmax(220px, 1fr))`
- Footer: single-row, minimal

### Whitespace Philosophy

The dark void of Martin's canvas communicates the same thing as Ollama's white void: *this tool gets out of your way.* Sections are generous with vertical space. Content is not crowded. Each idea gets room to breathe in the dark.

### Breakpoints

| Name | Width | Changes |
|------|-------|---------|
| Mobile | < 640px | Single column, stacked nav, hero text scales to 30px |
| Tablet | 640–768px | Minor spacing adjustments |
| Tablet wide | 768–1024px | 2-column layouts appear |
| Desktop | 1024px+ | Full layout, max-width container |

---

## 9. Iconography & Illustration

- **The knight sigil (⚔)** is Martin's mascot mark — used in the nav brand, hero, and as a section accent. It is the only illustrative element.
- No photographs.
- No decorative illustrations beyond the sigil.
- Integration icons: simple monochrome, displayed in bordered 0px-radius tiles (4px radius containers).
- All icons should be rendered in Pale (`#a8a8c0`) at rest, Soul Glow (`#9d7fd4`) on hover or active.

---

## 10. Do's & Don'ts

### Do

- Use **Cinzel for all display, headings, navigation, buttons, labels, and badges**
- Use **Inter for all body copy and descriptions only**
- Use **JetBrains Mono for all code, commands, and technical strings**
- Keep radius at **0px (interactive) or 4px (containers)** — the system is binary and sharp
- Use **Soul Glow sparingly** — one meaningful use per section maximum
- Apply **bottom-border accent** (`2px solid #9d7fd4`) to inputs as the defining input trait
- Apply **left-border accent** (`2px solid #9d7fd4`) to cards for emphasis
- Maintain the **four-surface dark hierarchy**: Void → Abyss → Depths → Cavern
- Letter-space all Cinzel usage: minimum **0.08em** at heading scale
- Keep all borders at exactly **1px** (except the 2px top/left accent lines)

### Don't

- Don't use **pill shapes (9999px)** — Martin is not Ollama
- Don't introduce **any chromatic color** outside the soul-purple family
- Don't use **light or white backgrounds** — ever
- Don't add **shadows** to any element — flat surfaces only
- Don't use **font weights above 600** — no bold, no black weight
- Don't use **gradients** anywhere in the UI
- Don't use **rounded corners on buttons or inputs** — 0px only
- Don't let **Soul Glow dominate** — if everything glows, nothing does
- Don't use **Inter for headings** or **Cinzel for body paragraphs**
- Don't add **decorative borders heavier than 2px**
- Don't use **color-coded semantics** (green = success, red = error) — Martin does not use traffic-light colors. Use text and iconography instead.

---

## 11. Voice & Tone (Brand Guidance)

Martin speaks like a knight, not a startup.

- **Short sentences.** Blunt. Purposeful.
- **No exclamation marks.** The kingdom does not celebrate noise.
- **Formal but not cold.** Cinzel creates warmth through gravity, not friendliness.
- **Lore-adjacent naming is encouraged** — surface tokens named Void, Abyss, Soul are part of the brand DNA, not just developer nicknames.
- **Commands read as invocations.** `martin run` is an instruction given, not a button clicked.

---

## 12. Quick Reference — Agent Prompt Guide

### Color Quick Reference

```
Page background:    Void        #0a0a0f
Card / nav:         Abyss       #111118
Input / code bg:    Depths      #1a1a24
Hover surface:      Cavern      #242433
Default border:     Stone       #2e2e3f
De-emphasis:        Ash         #4a4a62
Secondary text:     Mist        #6b6b8a
Body text:          Pale        #a8a8c0
Primary text:       Soul        #e8e8f0
Headline:           Pale White  #f5f5fa
Primary accent:     Soul Glow   #9d7fd4
Accent hover:       Dream       #c8b8e8
Accent bg fill:     Void Light  #5b4a8a
```

### Example Component Prompts

- *"Create a hero section on Void (`#0a0a0f`) with a ⚔ sigil above a 44px Cinzel headline at weight 600, letter-spacing 0.12em. Use Pale White (`#f5f5fa`). Below, add a Soul button (bg `#9d7fd4`, text Void, 0px radius, 10px 28px padding) and a Ghost button (transparent, border Ash, text Pale)."*

- *"Design a card on Abyss (`#111118`) with a 1px Stone border, a 2px Soul Glow left accent, and 4px radius. Title in Cinzel 13px weight 500 ls 0.10em in Pale White. Body in Inter 13px in Mist. No shadow."*

- *"Build a code block: background Depths (`#1a1a24`), 1px Stone border, 2px Void Light left accent, 4px radius. Label in Cinzel 9px ls 0.20em uppercase in Ash. Code in JetBrains Mono 12px in Dream (`#c8b8e8`). Comments in Ash. Prompt symbol in Soul Glow."*

- *"Design a tag: Cinzel 9px 500 ls 0.18em uppercase, 0px radius, Soul variant (bg `rgba(91,74,138,0.15)`, border `#5b4a8a`, text `#9d7fd4`)."*

- *"Create a navigation bar: background Abyss, top border 2px Soul Glow, height 52px. Brand: ⚔ MARTIN in Cinzel 16px weight 600 ls 0.14em in Pale White. Links in Cinzel 10px ls 0.18em in Mist. Right: Soul CTA button."*

---

*Martin Design System · v1.0 · Forged in Hallownest*