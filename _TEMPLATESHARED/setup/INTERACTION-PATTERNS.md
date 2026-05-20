# Interaction Patterns

These patterns are reusable across products generated from `_TEMPLATESHARED`.
They are not domain-specific.

## Modal And Bottom Sheet Standard

Use the HobbyMap BottomModal pattern for content-heavy overlays.

### When To Use BottomModal

Mobile:

- Use `BottomModal` for forms, filters, pickers, multi-step auth, profile edits,
  scheduling, detail actions, and any overlay with scrollable content.
- Use a small centered modal only for short blocking warnings/confirmations with
  one simple decision.

Web:

- On desktop, use the modal type that fits the workflow: centered modal for
  short dialogs, side drawer for detail/operations, full panel for complex flows.
- On mobile viewport (`isMobile` / responsive breakpoint), general modals must
  render as a bottom sheet.
- Exceptions on mobile viewport: simple warning/confirm modals with one short
  message and one or two actions may remain centered if they do not contain
  forms, lists, filters, or multi-step content.

### Required Bottom Sheet Behavior

The sheet should:

- render through a portal above the whole app;
- lock background/body scroll while open;
- animate in from `translateY(100%)` to `translateY(0)`;
- animate out by sliding down off-screen, not by disappearing abruptly;
- use a backdrop with tokenized overlay color;
- include a drag handle for content-heavy sheets;
- include a close button unless the flow intentionally blocks closing;
- keep a fixed/sticky footer when actions are persistent;
- keep content internally scrollable;
- close on backdrop/Escape/back only when the flow allows it;
- preserve mounted state until the closing animation completes;
- use semantic theme tokens and STRINGS;
- respect safe-area bottom spacing on mobile.

### Drag-To-Close Rule

Drag-to-close should activate only when:

- content scroll is at the top;
- the gesture moves downward;
- the gesture passes an activation distance before taking over;
- the drag passes a close threshold or downward velocity threshold.

The sheet must not steal normal scroll gestures from internal lists/pickers.
If a picker or nested scroll conflicts with the gesture, expose a
`disableDrag`/equivalent prop.

### Mobile Card Stack Effect

Mobile sheets may use the card-stack effect from this project:

- wrap the app content with a scalable screen wrapper;
- track open sheet count in a provider;
- scale the background only for the first/open root sheet;
- synchronize background scale with drag progress;
- avoid double-scaling nested sheets;
- provide an escape hatch such as `disableSheetScale`.

This effect is a product polish pattern, not product logic. Keep it in UI
infrastructure, not shared-core domain code.

### Web Implementation Notes

Web bottom sheets should mirror the mobile interaction:

- fixed root with `justify-content: flex-end`;
- portal to `document.body`;
- CSS Modules only;
- sheet background `var(--color-surface)`;
- text/icons from semantic tokens;
- `overscroll-behavior: contain`;
- body scroll lock;
- Escape and backdrop close;
- touch drag-to-close only when the sheet content is scrolled to top.

Do not implement mobile viewport forms as tiny centered desktop dialogs unless
they are simple warnings.

## Password Form Standard

All auth/password forms must share one password policy in shared-core and the
backend.

Applies to:

- register;
- reset password;
- change password;
- admin create user;
- admin reset password;
- any onboarding flow that creates credentials.

### Required Password Rules

- Minimum 8 characters.
- At least one uppercase letter.
- At least one lowercase letter.
- At least one number.
- Confirmation field must match password.

### Required UX

- Show the requirements as a checklist while the user types.
- Mark each requirement as met/unmet.
- Show confirm-password mismatch inline.
- Disable submit while invalid or submitting.
- Show backend errors inline.
- Keep labels, helper text, and errors in STRINGS for `pt-BR`, `en`, and
  `de-DE`.
- Do not duplicate password validation locally in screens. Shared-core owns the
  client validation helper/hook; backend serializers enforce the same rules.

### Required Shared-Core Contract

Shared-core should expose:

- password rule constants;
- a validator returning structured requirement status;
- a form hook/view model for auth forms;
- localized string keys for each requirement and error.

Backend serializers must reject passwords that do not meet the same policy.
