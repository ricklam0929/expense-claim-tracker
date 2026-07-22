# Product

## Register

product

## Users

A retail store manager (single primary user) who fronts a $1,500 petty cash float and reimburses store team members for out-of-pocket expenses. Used in short bursts — often one-handed on a phone in the middle of a shift, sometimes at a desk when preparing the twice-monthly submission to finance. Team members' names and amounts are the data; speed and correctness of entry are the job.

## Product Purpose

Track petty cash end-to-end: expense lines per team member, twice-monthly submission batches (draft → submitted → reimbursed), and per-person running balances including partial payouts and carry-forwards. Success = the manager always knows exactly who is owed what, with less than a minute of data entry per batch (OCR import from a photographed or PDF list does the bulk work; every imported line is human-reviewed).

## Brand Personality

Trustworthy, warm, exacting. A banker's ledger, not a startup dashboard: money is treated with the visual seriousness of a well-kept paper ledger (red ink = owed, green ink = settled), but the interactions are modern and effortless. Feels like something you'd keep in the cash drawer.

## Anti-references

- Corporate ERP / spreadsheet software: dense gray grids, toolbar chrome, Excel-with-a-login energy.
- Generic SaaS admin dashboard: stat-card heroes, purple gradients, template sidebar layouts.
- Playful / cartoonish apps: mascots, emoji-heavy UI, toy-like rounding. Money handling must read as serious.

## Design Principles

1. **The ledger is the interface.** Real bookkeeping semantics (red/green ink, running balances, heavy total rules, perforated receipt edges) carry the visual identity — decoration that encodes meaning, never decoration alone.
2. **Entry is the bottleneck; attack it.** Prefilled dates, name autocomplete that grows itself, OCR import with review — every feature earns its place by removing keystrokes.
3. **Never trust a machine with money.** Every automated step (OCR, prefills) surfaces for human review before it becomes a record; nothing saves silently.
4. **One glance, one answer.** The hero note answers "how much do I owe my team" before anything else; each staff page answers "how much do I owe this person."
5. **Serif for moments, mono for money.** Display serif is reserved for the few emotional anchors (hero amount, card titles); all figures are tabular mono and align to the penny.

## Accessibility & Inclusion

- WCAG AA: ≥4.5:1 body text contrast, visible keyboard focus, `prefers-reduced-motion` respected.
- Phone-on-the-floor use: comfortable one-handed touch targets, readable type at arm's length, forms that work with the native keyboard and pickers; no hover-dependent affordances.
