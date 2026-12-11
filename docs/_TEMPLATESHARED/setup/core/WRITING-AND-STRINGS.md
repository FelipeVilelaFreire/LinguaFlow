# Writing And Strings

This file is mandatory because copy quality and localization are product
quality. Treat hardcoded visible text as a bug.

## STRINGS Rule

If a user can see it, it must come from STRINGS.

Applies to:

- JSX/TSX text nodes;
- button labels;
- placeholders;
- aria labels;
- titles/tooltips;
- empty/loading/error states;
- modal titles and body copy;
- table headers;
- tabs;
- status badges;
- toasts;
- form helper text;
- validation messages;
- notification text;
- admin sidebar/topbar/list/detail/form text.

Admin uses `STRINGS.admin.*` or `STRINGS.admin.common.*`.

## Locale Rule

When adding a visible string, update all locales together:

- `pt-BR`;
- `en`;
- `de-DE`.

Do not leave Portuguese inside English/German files. Do not leave English
inside Portuguese/German files. Do not create placeholder translations.

## Key Naming

Use semantic camelCase keys based on product meaning:

```ts
routine.createSuccess
admin.users.fields.email
notifications.messages.invite
```

Do not create generated-looking keys from file paths, component names, or raw
literal text.

## Parameterized Copy

Parameterized copy must be a function:

```ts
inviteMessage: (name: string) => `${name} sent you an invite.`
```

Do not concatenate translated fragments in components.

## Copy Quality

- Write final UI copy, not placeholder copy.
- Use calm, direct language.
- Empty states should explain what happened and offer the next useful action
  when there is one.
- Error states should be specific enough to act on without exposing internal
  stack/system language.
- Admin copy should be operational and scannable.
- Do not use “coming soon”, “lorem”, “TBD”, “TODO”, or “implement later” as
  user-visible copy.

## Encoding Rule

Before finishing any docs, strings, admin-visible copy, or template examples,
search for mojibake/encoding artifacts:

```powershell
rg -n "Ă|Ã|Â|в|�|ð" docs packages frontend web mobile backend
```

Fix source strings first and rebuild shared-core when touched.

## Final String Checks

Run these or their project-specific equivalent:

```powershell
rg -n ">([^<{]+)<|placeholder=['\"]|title=['\"]|aria-label=['\"]" web mobile frontend packages
rg -n "STRINGS\\.admin|STRINGS\\." web mobile frontend packages
rg -n "coming soon|lorem|TODO|TBD|placeholder-only|implement later|not implemented" web mobile frontend backend docs
```

Review every hit manually. Some hits can be valid in tests/docs/examples, but
none can be accidental visible UI copy.
