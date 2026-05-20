# Business Model Standard

Business rules must be explicit before implementation.

## Rules

- Do not invent monetization or pricing outside project docs.
- Marketplace/payment behavior must be backend-owned.
- Subscription/plan visibility must be backend-owned.
- Admin reporting must reflect backend facts, not frontend guesses.

## First-Pass UI

If marketplace or business features are in the blueprint, first-pass UI must show realistic but clearly demo-safe data:

- service cards;
- order statuses;
- seller/professional profiles;
- dashboard revenue/order snapshots only if allowed;
- admin operational views.

Do not implement real payment capture unless explicitly requested.

## Admin Financial Model

When the project has revenue, plans, marketplace, subscriptions, orders, or
cost tracking, define the admin financial model before building screens:

- entities and formulas;
- assumptions and editable inputs;
- dashboard cards/charts/tables;
- scenario controls;
- allowed/exportable outputs;
- backend-owned facts vs demo projections;
- permissions for viewing and changing financial data.

Document that scope in `docs/ADMIN-SPEC.md` and keep calculations out of
render-only components.
