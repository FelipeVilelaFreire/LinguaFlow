# Admin Permissions, Modals, And Transitions

Admin screens need stronger guardrails than public product screens because
actions are operational and often destructive.

## Permissions

Backend owns admin permission truth. Admin UI may only render capability flags
confirmed by the backend. Do not infer permissions from route names, button
visibility, local roles, or string comparisons in JSX.

Every admin module should define:

- required route permission;
- per-action permissions for create, edit, delete, export, approve, suspend,
  refund, publish, or restore;
- unauthorized state copy;
- disabled action reason when an action is visible but unavailable.

## Warning And Confirm Modal Usage

Use warning/confirm dialogs for:

- destructive actions;
- irreversible state changes;
- leaving a dirty form;
- applying a bulk action;
- changing role, plan, status, payout, payment, or moderation state;
- system settings that affect other users.

Use a warning modal before the final confirm when the user needs context. Use a
single confirm dialog for straightforward delete/discard flows.

Do not use browser-native alert or confirm APIs.

## Admin Transition Screens

Use transition screens for meaningful operational handoffs:

- login -> dashboard;
- save -> refreshed detail;
- delete -> list;
- role/status changed -> audit-aware refresh;
- import/export started -> background job screen;
- moderation action -> queue refresh.

Normal table loads use inline spinner/skeleton. Do not replace every data fetch
with a full-screen transition.
