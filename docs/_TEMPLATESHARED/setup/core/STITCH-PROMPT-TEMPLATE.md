# Stitch Prompt Template

Use this when the project benefits from visual exploration before
implementation. The Architect should fill this, then review the Stitch output
before implementation starts.

```text
Design product screens for: {project_name}

Product summary:
{short_product_summary}

Audience:
{primary_users}

Platforms to visualize:
{web | mobile | admin | all}

Design personality:
- calm
- polished
- practical
- product-specific
- not a generic SaaS template

Important architecture constraints:
- Backend owns product truth.
- Web/mobile/admin screens render states and actions only.
- Visible text will later come from STRINGS.
- Use reusable components and consistent layout patterns.
- Avoid placeholder screens.

Screens to design:
1. {screen_name}
   Purpose: {purpose}
   Primary user action: {action}
   Required states: populated, loading, empty, error, unauthorized when relevant.
2. {screen_name}
   Purpose: {purpose}
   Primary user action: {action}
   Required states: populated, loading, empty, error, unauthorized when relevant.

Admin requirements, if admin exists:
- protected shell;
- grouped sidebar;
- topbar with account/avatar;
- dashboard;
- list page;
- detail page;
- tabs;
- form page;
- compact row actions;
- warning/confirm modal patterns.

Mobile requirements, if mobile exists:
- compact navigation;
- touch-friendly cards;
- bottom-sheet behavior for content-heavy overlays;
- clear empty/loading/error states.

Do not create:
- marketing-only landing page unless explicitly requested;
- generic placeholder dashboard;
- random purple/blue gradient SaaS look;
- hardcoded-looking lorem ipsum blocks;
- card-inside-card layouts;
- oversized hero sections for operational tools.

Output expected:
- screen-by-screen visual proposal;
- navigation flow;
- component hierarchy;
- notes for responsive/mobile behavior;
- any assumptions that need confirmation.
```
