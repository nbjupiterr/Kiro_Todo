---
inclusion: always
---
# Frontend Design Principles

This project follows intentional, distinctive design principles (adapted from the Frontend Design skill by Anthropic).

## Design Identity
- **Subject:** Personal task management — the physicality of planning, desk tools, paper, ink
- **Audience:** Single user who values clarity and aesthetic pleasure in their tools
- **Signature Element:** Segmented subtask progress blocks showing individual subtask states

## Palette (grounded in subject)
- Primary: #e85d04 (warm vermilion — ink on kraft paper)
- Background: warm off-whites (#fafaf8, #f2f1ee) — unbleached paper
- Text: true near-black (#1a1a1a), not blue-black
- Borders: warm gray (#e8e6e1)
- Muted priority colors (not neon): red #c0392b, amber #d4870f, green #2d8a56

## Typography
- Display: Playfair Display — characterful serif, used ONLY for:
  - Project names (page titles)
  - Auth page headings
  - Today page heading
  - Calendar month titles
  - Empty state headings
- Body: Inter — clean, precise, disappears into content
- Rule: NEVER use display font for buttons, labels, small text, or UI chrome

## Design Principles (from SKILL.md)
1. **Spend boldness in one place** — the serif display headings are the one risk. Everything else stays quiet and disciplined.
2. **Structure encodes real information** — columns represent workflow stages, segmented progress shows individual subtask states, priority colors mean something.
3. **No numbered markers** unless content is genuinely sequential.
4. **Animation serves purpose** — drag feedback, modal entrance, hover states. Never ambient or decorative.
5. **Copy describes what things DO** — "Add task", "Sign in", not "Get started on your productivity journey".
6. **Empty states direct action** — they don't apologize, they invite.
7. **Reduced motion respected** via prefers-reduced-motion media query.

## Anti-patterns to avoid
- Generic cream + terracotta + serif combination (the "AI design" look)
- Acid-green or neon accents on dark backgrounds
- Dense newspaper-column layouts without purpose
- Numbered section markers (01, 02, 03) for non-sequential content
- Decorative animation that makes the design feel AI-generated
- Big gradient hero sections with abstract shapes
- Using the display font for anything small or functional

## Signature: Segmented Subtask Progress
Instead of a plain progress bar, subtasks render as individual colored segments.
Each segment represents one subtask — filled when complete, empty when pending.
This makes task state immediately visible at a glance without reading numbers.
