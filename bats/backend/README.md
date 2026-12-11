# Backend Automation

Run the main scripts from the repository root or by double-clicking them on Windows.

```bat
bats\migrations.bat
bats\seed.bat
```

- `bats\migrations.bat`: runs Django migrations without seeds.
- `bats\seed.bat`: interactive backend seed flow for ES, IT, DE, paired choices, or all seeds.

Compatibility backend helpers still live in this folder:

```bat
bats\backend\setup.bat
bats\backend\migrations.bat
```

Do not recreate `backend\bats`; `bats\` is the single automation root.
