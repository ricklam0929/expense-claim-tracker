# Design System: Petty Cash Tracker

> Generated for Google Stitch prompting via the `stitch-design-taste` skill. This
> document describes the interface **as actually shipped** at
> `index.html` (single-file HTML/CSS/JS, no build step) — not an aspirational
> direction. A prior version of this file described an unimplemented "Banker's
> Ledger" dark-felt concept; that concept was never built and has been replaced
> here with the real, live design language.

## 1. Visual Theme & Atmosphere

A warm, exacting ledger for a small retail team's petty cash float. The
atmosphere reads as **trustworthy paperwork, not a SaaS dashboard**: cream
paper-toned surfaces, a single confident forest-green accent, and serif
moments reserved for the few places money or the brand name is spoken aloud.
This is a **Daily App Balanced** density (4/10) — comfortable one-handed
phone use during a retail shift, not gallery-airy and not cockpit-dense.
Variance stays low (3/10, **Predictable Symmetric**) — a financial tool for
quick daily entry earns nothing from asymmetric or chaotic layout, since
scanability and one-glance trust matter more than visual drama. Motion is
**Fluid CSS** (5/10): tactile press feedback and soft easing throughout, but
no scroll-hijacking, no perpetual loops — the tool should feel calm, not busy.

## 2. Color Palette & Roles

- **Parchment Canvas** (`#F0EADA`) — primary page background. *(User-specified.)*
- **Card White** (`#FFFFFF`) — card and modal fill, sits lighter than canvas for layering.
- **Deep Pine** (`#314F40`) — single primary accent. Primary buttons, the wordmark logo mark, focus rings, links, "Cash on Hand" hero card fill. *(User-specified.)*
- **Pine Hover** (`#25392E`) — pressed/hover state of Deep Pine, roughly 15% darker.
- **Dusk Blush** (`#DFB8B6`) — secondary accent. *(User-specified; see note below.)*
- **Ink** (`#2E3B33`) — primary text color, a warm near-black tinted toward the Pine hue (never pure `#000000`).
- **Ink Muted** (`#6B7A72`) — secondary text: captions, metadata, helper copy.
- **Settled Green Wash** (`#DCEBE2`) / **Settled Green Ink** (`#2E5A45`) — "reimbursed / paid" state background and text.
- **Owed Amber Wash** (`#EFE1C4`) / **Owed Amber Ink** (`#5A4419`) — "awaiting reimbursement / owed" state background and text.
- **Hairline** (`rgba(46,59,51,0.12)`) — card borders and dividers, 1px only.
- **Danger** (`#9A3B2E`) — destructive confirm text only (delete, two-tap confirm).

**Note on Dusk Blush and the "max 1 accent" rule:** this skill's default
constraint is a single accent. The brief specified three colors, and this
app already carries a deliberate two-color *semantic* system (green =
settled/paid, amber = owed/pending — not decoration, real bookkeeping
meaning). Dusk Blush is documented here as an available **third semantic
role**, not yet wired into the live app: a soft, non-alarming highlight for
a future state that shouldn't read as "success" (green) or "action needed"
(amber) — e.g. a neutral "submitted, nothing to do" badge. Do not apply it
as decoration; give it a real meaning before shipping it, matching how green
and amber are used today.

## 3. Typography Rules

- **Display (moments only):** `Zodiak` (serif, via Fontshare) — the app
  wordmark only, on the login screen and header. Weight 700, tight tracking
  (-0.01em). This is a deliberate departure from this skill's default serif
  ban: Zodiak is a distinctive modern serif (not Times/Georgia/Garamond),
  used exactly once per screen as a brand moment, never in body copy or data.
- **Labels & section titles:** `Raleway` (sans, 600–700) — card labels,
  section headings, modal titles. Small sizes (11–22px), always bold.
- **Money figures:** `Newsreader` (serif, 500–700) — every dollar amount of
  visual weight (stat card values, batch totals). Paired with
  `font-variant-numeric: tabular-nums` so figures align to the cent.
- **Body & data:** `Inter` (sans, 400–700) — this skill bans Inter by
  default for "premium/creative" contexts, but this is a trust-first
  financial utility, not a creative surface; Inter's neutrality is the
  correct choice here (same reasoning this skill grants public-sector /
  accessibility-first briefs). All form inputs, table-like rows, buttons,
  and running text use it.
- **Line length:** modal body copy and hints stay well under 65ch; this is a
  narrow-column utility, not long-form reading.
- **Minimum size:** 11px for uppercase tracked labels only; all functional
  body text is 12.5–14px, never smaller on mobile.

## 4. Component Stylings

- **Buttons:** Flat fills, no outer glow, no gradients. Primary = Deep Pine
  fill / cream text. Ghost/ text-link secondary actions, no bordered
  "secondary button" style. Every button gets `scale(0.97)` tactile
  feedback on `:active` (150ms), governed globally, with a
  `prefers-reduced-motion` fallback that drops the transform but keeps color
  transitions.
- **Cards:** Used only where elevation communicates real state — the two
  hero stat cards (Pending Payout, Cash on Hand), the Owed to Team Members
  card, batch cards. Corner radius 14–16px (never above 18px, even for
  modals). Where a card would nest inside another card (e.g. a claim list
  inside a batch card), it is flattened to a hairline top border instead —
  no boxes inside boxes.
- **Checkboxes (claim tick boxes):** a plain 16px input wrapped in a
  `<label class="check-hit">` that carries the 8px padding + negative-margin
  expansion for a ~32px real tap target (padding on the input itself shifts
  the native glyph out of alignment in Chrome). Sit at the *batch-topline*
  level, not per line-item, so one tap selects an entire person's claims in
  a batch for reimbursement.
- **Progress bars:** thin (6px), fully rounded, filled in Settled Green Ink,
  no background-track drama — used to show how much of a batch has been
  paid out to the team so far.
- **Inputs:** Label above input always, 1px hairline border, 8px radius,
  right-aligned numeric fields with `step="0.01"`. Native date/month pickers
  used as-is, never custom-built.
- **Loading state:** a single plain-text "Loading…" on the boot screen — no
  skeleton system. Justified departure from this skill's default: the
  backend fetch is a single near-instant Redis read, not a multi-section
  async load; a skeleton would be unearned complexity here.
- **Empty states:** short, specific sentences ("Nothing owed right now — all
  caught up.", "No batches submitted yet this month.") — never a bare "No
  data."
- **Error states:** inline, next to the field that failed, in Danger red.
  Never `window.alert()`.

## 5. Layout Principles

- Single-column content constrained to `max-width: 1100px`, centered.
- Two-column grid (`grid-template-columns: 1fr 1fr`) for the paired hero
  stat cards; collapses to one column under 760px.
- No 3-equal-card rows anywhere in the product.
- `min-height: 100dvh` on the login/boot screen, never `100vh`, to avoid the
  iOS Safari viewport jump.
- Modals are centered overlays with a soft tinted shadow (not pure black),
  used for the four genuinely modal flows (New Batch, Staff ledger, Change
  Password, OCR review) — not overused for simple inline edits, which use
  in-place expansion instead (e.g. "View breakdown" inline expand, not a modal).

## 6. Motion & Interaction

- Global button easing: `cubic-bezier(.16,1,.3,1)` (exponential-out), 120–200ms.
- Tactile press feedback (`scale(0.97)`) on every button, globally.
- Soft inset highlights (not drop shadows) on the two most "elevated"
  surfaces — the Cash on Hand hero card and modal cards — simulating a
  faint physical edge rather than a floating card.
- No perpetual/infinite loops anywhere — this is a task tool, not a status
  dashboard; idle elements stay still.
- No scroll-triggered reveals: this app's core lists re-render on every
  state change (add item, tick a claim, mark reimbursed), so an entrance
  animation would replay on every interaction, not just on load — explicitly
  rejected for that reason.
- Every animated rule has a `prefers-reduced-motion: reduce` fallback.

## 7. Anti-Patterns (Banned)

- No emojis anywhere in the UI.
- No purple/neon "AI gradient" aesthetic — never used, never will be.
- No pure black (`#000000`) — Ink is a warm near-black tinted to the brand hue.
- No box-shadow glows; shadows (where used) are tinted to the ink hue, not generic black.
- No 3-equal-card feature rows.
- No decorative status dots.
- No `window.alert()` / `confirm()` / `prompt()` for any flow.
- No nested cards (box-inside-a-box) — flatten to hairline dividers instead.
- No generic circular spinners.
- No fake/rounded numbers — every figure on screen is real transaction data, tabular and exact to the cent.
- No AI copywriting clichés ("Elevate", "Seamless", "Unleash", "Next-Gen") anywhere in UI copy.
- No serif anywhere outside the wordmark and money figures specifically — never in buttons, labels, or body text (this app's one deliberate, scoped exception to the general serif ban, documented in Section 3).
