# Screen Spec Template

Create one section per primary screen. A route is not ready until this contract
is complete.

## Screen

- Screen name:
- Platform(s): web / mobile / admin
- Route(s):
- Auth rule:
- Allowed roles:
- Navigation parent:
- Primary user goal:
- User should know they are here because:
- Next best action after completion:

## Ownership

- Backend owns:
- Shared-core owns:
- Web/mobile/admin render:

## Data Contract

- Backend endpoint(s):
- API DTO type(s):
- Shared-core app model:
- Mapper(s):
- View model/hook:
- Seed fallback required: yes/no

## Layout

- Header:
- Primary content:
- Secondary content:
- Actions:
- Filters/search/sort:
- Responsive behavior:
- Empty/error/loading placement:
- Context/orientation pattern: breadcrumb / step trail / active nav / mode badge

## Create/Edit/Detail Parity

- Is this part of a create/edit/detail loop: yes/no
- Detail/public screen it must mirror:
- Shared sections/components:
- Preview/view-public action:
- Post-save route:
- Fields that must appear exactly where users see them later:

## Overlays And Forms

- Opens modal/sheet: yes/no
- Desktop overlay type:
- Mobile viewport behavior:
- BottomModal required: yes/no
- Backdrop/Escape/back close allowed:
- Sticky footer actions:
- Internal scroll behavior:
- Password form present: yes/no
- Password rules visible: minimum 8 / uppercase / lowercase / number
- Confirm password field required: yes/no

## States

| State | Required UI | Source |
|-------|-------------|--------|
| Loading | | |
| Empty | | |
| Error | | |
| Unauthorized | | |
| Offline | | |
| Populated | | |

## Visible Text

List semantic STRINGS keys. Do not use literal labels in components.

| Key | pt-BR intent | en intent | de-DE intent |
|-----|--------------|-----------|--------------|
| | | | |

## Theme

- Background token:
- Surface token:
- Primary text token:
- Secondary text token:
- Icon color rule:
- Fixed bright surface exceptions:

## Admin Notes

Only for admin screens:

- Table columns:
- Detail tabs:
- Row actions:
- Bulk actions:
- Dangerous actions:
- Audit events:

## Acceptance Checklist

- [ ] Route exists only if listed in `APP-BLUEPRINT.md`.
- [ ] Backend owns all product rules.
- [ ] Shared-core owns DTO mapping, service, hook, and view model.
- [ ] UI renders loading, empty, error, unauthorized, and populated states.
- [ ] UI uses STRINGS in all locales.
- [ ] UI uses semantic theme tokens.
- [ ] Seed data or API data makes the first run look populated.
- [ ] Content-heavy mobile/mobile-viewport overlays use BottomModal.
- [ ] Password forms use shared-core/backend validation and confirm-password UX.
- [ ] User can tell where they are, what step they are on, and what happens next.
- [ ] Create/edit mirrors the final detail/public page when applicable.
