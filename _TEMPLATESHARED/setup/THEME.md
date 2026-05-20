# Theme Standard

Light and dark themes are required.

Theme choices should support calm design: readable contrast, restrained accent
use, quiet surfaces, and consistent hierarchy in both light and dark mode.

## Shared Tokens

Shared-core defines semantic token names.

Web/admin map them to CSS variables.

Mobile maps them to React Native theme values.

## Required Controls

Web/admin:

- visible theme toggle;
- persisted selection;
- system preference fallback.

Mobile:

- theme-aware styles;
- persisted or system theme support.

## Forbidden

- component-level hardcoded hex colors;
- `COLORS.white` in theme-sensitive UI;
- gray token shortcuts like `colors.gray500` in components;
- color decisions outside theme files.

## Surfaces And Overlays

Page shells, route wrappers, sticky headers, fullscreen panels, and app chrome
use background/surface tokens, not white literals.

Bottom sheets, modals, drawers, and admin panels must use semantic tokens:

- background/surface;
- raised surface;
- text primary/secondary;
- border;
- backdrop/overlay;
- shadow;
- focus;
- destructive/success/warning states.

Dark mode must not depend on fixed colors from shared constants. UI components
should consume theme-aware tokens (`var(--...)` on web/admin and theme objects
on mobile).
