# Final Stop

Before final response, answer these questions. Any "no" is a blocker unless it
is explicitly outside the blueprint.

1. Did the project follow `core/START-HERE.md`?
2. Did the planner/implementation use `COPY-MAP.md` instead of inventing a new
   structure?
3. Is backend still the source of product truth?
4. Are BFF/API routes only bridges?
5. Are web, mobile, and admin render-only?
6. Are shared DTOs, mappers, services, hooks, routes, and view models in
   shared-core?
7. Is every visible string in STRINGS?
8. Were `pt-BR`, `en`, and `de-DE` updated together?
9. Are colors, spacing, radii, font weights, and shell backgrounds using
   tokens?
10. Are primary screens state-complete: loading, error, empty, unauthorized
    when relevant, and populated?
11. Does the primary entity flow go backend DTO -> shared-core mapper/service
    hook -> web/mobile render?
12. Does create/edit mirror the final detail/public model?
13. Are auth, password policy, onboarding, profile/account, and permissions
    implemented when relevant?
14. Are notifications backend truth plus shared-core hooks when relevant?
15. Is admin built from the shell/sidebar/topbar/list/detail/tabs/form examples
    when admin exists?
16. Are `.env.example` files present for every runtime surface?
17. Are seeds/demo data realistic and idempotent?
18. Did static checks run and were hits reviewed?
19. Did practical build/typecheck checks run when feasible?
20. Does `docs/IMPLEMENTATION-REPORT.md` include a Template Status section
    saying the initial template has been consumed and future Codex sessions
    should read project docs first?
21. Are known gaps reported clearly with exact next commands?
