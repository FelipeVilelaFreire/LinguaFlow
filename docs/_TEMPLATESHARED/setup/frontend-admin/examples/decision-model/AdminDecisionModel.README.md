# Admin Decision Model Example

Use this pattern for admin tools that are not CRUD pages: financial models,
business planning, capacity planning, pricing simulators, marketplace
projections, hiring plans, runway tools, and operational decision consoles.

This is inspired by HobbyMap's financial model, but generalized for new
projects.

## Rule

Decision models are admin core product. They must be treated as first-class
screens with config, engine, UI, strings, persistence, and documented premises.

## Required Structure

```text
apps/business-model/
  BusinessModelPage.jsx
  BusinessModelPage.module.css
  BusinessModel.config.js
  BusinessModel.engine.js
  components/
    ScenarioModal/
    AssumptionModal/
    SheetTable/
    MetricCard/
```

## Responsibilities

- `*.config.js`: constants, presets, row definitions, scenario defaults, source
  notes. No JSX.
- `*.engine.js`: pure calculation functions. No React, no strings, no DOM.
- `*.jsx`: render only, state orchestration, modals, tables, cards.
- `STRINGS.admin.*`: all visible text, including modal titles, row labels,
  button labels, helper text, empty/error states, and aria labels.
- CSS Modules: visual layout only, token-based.

## UI Standard

The page should include:

- header with title, subtitle, and action buttons;
- KPI/decision cards;
- scenario controls;
- assumptions/capital/cost/revenue modals;
- spreadsheet-like projection table;
- collapsible sections;
- editable assumptions;
- saved scenario/version key;
- export action when useful;
- documented real-data calibration when backend endpoints exist.

## Financial Model Lessons

Keep conceptual modules separate:

- Infra/capacity: cost to serve usage.
- Marketing/acquisition: spend, channels, CAC, conversion, payback.
- Revenue/result: pricing, fees, taxes, EBITDA, cash, runway.
- Capital: initial cash, injections, founder time, hiring.
- Scenarios: pessimistic/base/optimistic and feature toggles.

Do not hide all assumptions in JSX. A future project should be able to adjust
the model by editing config and strings, not by searching through a huge page.
