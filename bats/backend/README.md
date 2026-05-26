# Backend Automation

Run these scripts from the repository root or by double-clicking them on Windows.

```bat
bats\backend\setup.bat
bats\backend\migrations.bat
```

- `setup.bat`: interactive backend setup for ES, IT, DE, or all seeds.
- `migrations.bat`: runs Django migrations without seeds.

Do not recreate `backend\bats`; `bats\` is the single automation root.
