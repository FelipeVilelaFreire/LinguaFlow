# Theme And Tokens

Theme-sensitive UI must use tokens. Random color, spacing, radius, shadow, and
font values in components are template failures.

## Token Rule

Use existing theme tokens for:

- colors;
- backgrounds;
- borders;
- spacing;
- radius;
- shadows;
- typography;
- z-index;
- focus rings;
- semantic status colors.

If a token does not exist, add a token intentionally instead of hardcoding the
value inside a component.

## Web/Admin

- Use CSS Modules for static styling.
- Use CSS variables/tokens such as `--color-background`, `--color-surface`,
  `--color-text`, and semantic status tokens.
- Page shells, route wrappers, sticky headers, and fullscreen panels use
  background/surface tokens.
- Reserve white for intentional cards, modals, inputs, and isolated content
  surfaces.
- Inline styles are allowed only for dynamic values such as measured dimensions,
  animation coordinates, CSS custom properties, or data-driven colors that come
  from tokens.

## Mobile

- Use `.styles.ts` for static styles.
- Use shared theme tokens/adapters.
- App shells, tab shells, route headers, and fullscreen screens use
  `colors.background` or surface tokens.
- Do not use `colors.white` as a default screen background.
- Do not use `fontWeight: 'bold'`; use project font family/weight tokens.

## Checks

```powershell
rg -n "#[0-9a-fA-F]{3,8}|rgb\\(|rgba\\(|hsl\\(|hsla\\(|\\bwhite\\b|\\bblack\\b" web mobile frontend packages
rg -n "style=\\{\\{|fontWeight:\\s*['\"]bold['\"]|backgroundColor:\\s*(colors|COLORS)\\.white" web mobile frontend packages
```

Every hit must be reviewed. Theme files, token definitions, tests, and
intentional isolated surfaces can be valid.
