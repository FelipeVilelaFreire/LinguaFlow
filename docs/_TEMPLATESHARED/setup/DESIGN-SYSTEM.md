# Design System

The project must use a centralized design system.

The visual default is calm design. See `PRODUCT-POLISH-PATTERNS.md`.

Brand identity is part of the design system. New projects must define logo,
wordmark/display name, favicon/app icon, and light/dark behavior before
implementation.

## Token Ownership

Shared-core owns semantic token names:

- colors: background, surface, surfaceRaised, textPrimary, textSecondary, border, focus, primary, primaryHover, success, warning, error, info
- brand: displayName, logoAlt, tagline/welcome string keys, preferred accent
- spacing
- radius
- typography
- shadows
- z-index
- breakpoints

Web/admin implement tokens as CSS variables.

Mobile implements tokens as theme objects/adapters.

Interaction patterns such as BottomModal, responsive modal behavior, and
password-form feedback are defined in `INTERACTION-PATTERNS.md`.

## Theme Requirements

Light and dark themes are required.

Components must use semantic tokens:

- `var(--color-surface)`
- `var(--color-text-primary)`
- `var(--color-border)`
- `var(--color-primary)`
- `var(--color-error)`

Overlay/sheet components must also use semantic tokens for:

- backdrop/overlay;
- modal/sheet surface;
- sheet handle;
- close icon;
- sticky footer;
- focus ring;
- destructive/confirm actions.

Forbidden in component CSS:

- fixed hex colors except in theme token definitions;
- `white`, `black`, gray token shortcuts in components;
- visual styles that cannot adapt to dark mode.

## UI Character

Default product style:

- professional;
- dense enough for repeated work;
- visually rich without marketing fluff;
- calm, clear, and low-noise;
- clear hierarchy;
- polished cards/tables/forms;
- accessible contrast;
- no decorative gradient blobs/orbs/bokeh.
- no overloaded CTAs, badges, motion, or competing accents.

For operational apps/admin:

- prioritize scanability;
- use side navigation;
- use tables, filters, status chips, detail panels;
- avoid oversized marketing-style hero sections.

For public landing pages:

- visually persuasive;
- product name/logo visible in the first viewport;
- include real product/domain imagery or seeded entity cards;
- make the product subject visible in the first viewport.

## CSS Rules

- Use CSS Modules for web/admin screens and components.
- Co-locate `Component.tsx` with `Component.module.css`.
- Do not put cards inside cards.
- Do not use page sections as floating cards.
- Use stable dimensions for boards, grids, metric tiles, cards, and controls.
- On mobile viewport, content-heavy modal layouts become bottom sheets.
- Keep sheet actions reachable with sticky footers when the content scrolls.
