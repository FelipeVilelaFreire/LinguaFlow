# Continua

Leia este arquivo antes de continuar a implementacao. Depois de ler e absorver,
apague este `continua.md` para ele nao virar documentacao permanente duplicada.

## Contexto

O usuario esta modelando o sistema de progressao do LinguaFlow. A direcao
aprovada e:

```txt
Adventure e Study sao modulos separados, mas seguem uma unica linha de aprendizado.
Backend e fonte da verdade.
shared-core e o contrato/brain cross-platform.
web/mobile renderizam.
```

O objetivo de produto e evitar que XP vire farm vazio. XP mede volume; rank,
nota de fase e missoes devem representar qualidade.

## O Que Foi Feito Nesta Sequencia

### Audio/TTS

- Removido o fluxo ativo de audio/TTS de IA da aventura.
- `bats/backend/setup.bat` nao oferece mais setup de Piper/TTS apos seed.
- Backend ainda tem arquivos/metodos legados de voz desativados, mas sem rota
  ativa de produto.

### HP/XP/Hero Loop

- Hero agora tem HP, XP, level e rank.
- HP perde vida por erros de secao.
- HP recupera passivamente `+50` a cada `4h`.
- Itens de mochila podem recuperar HP por `hp_effect`.
- Erro em sequencia pesa mais: a partir do terceiro erro seguido a perda acelera.
- Se chegar a `0 HP`, web/mobile mostram modal/sheet bloqueante para sair ou
  abrir mochila.
- HUD de HP foi colocado no runner web/mobile.
- Tela de heroi e perfil mostram HP/XP/rank.

### Rank Global

- Usuario novo:

```txt
HP: 100/100
XP: 0
Level: 1
Rank: Bronze III
```

- Rank global atual e derivado de `HeroProfile.xp_total`.
- Ladder atual:

```txt
Bronze III/II/I
Prata III/II/I
Ouro III/II/I
Platina III/II/I
Diamante III/II/I
Mestre
Lendario
```

- A decisao de produto e manter:

```txt
Rank global = identidade de longo prazo
Nota F..S+ = performance de secao/fase/missao
```

### Section Score E Phase Grade

- Backend agora calcula e retorna `section_result` em `section-progress`.
- Backend agora retorna `phase_grade` em `complete`.
- Secao mede score/grade imediata.
- Fase e a unidade principal de qualidade.
- Fase com nota melhor ganha mais XP.
- XP de fase normal atual:

```txt
F  = 10
E  = 20
D  = 35
C  = 55
B  = 80
A  = 120
S  = 155
S+ = 190
```

- Boss usa multiplicador.

### Tokens De Progressao

- Criado `packages/shared-core/src/theme/progressionTheme.ts`.
- Exports:

```ts
HERO_RANK_THEME
MISSION_GRADE_THEME
getHeroRankTheme(rank)
getMissionGradeTheme(grade)
```

- Perfil web/mobile usa `getHeroRankTheme` em vez de cor local.

### Rotina, Streak E Historico

- Antes: Study gravava `StudyDayCompletion`; Adventure so atualizava streak na
  fase completa.
- Agora existe `DailyGoalActivity` para atividade diaria por area ativa.
- `record_daily_activity()` centraliza streak/historico.
- Concluir secao da aventura agora:
  - registra atividade diaria;
  - atualiza `DailyStreak`;
  - marca o dia no historico da area ativa.
- Completar fase tambem registra atividade como fallback.
- Completar estudo continua gravando `StudyDayCompletion` e tambem atualiza
  streak pelo servico central.
- Historico mensal junta study completions + adventure daily activities.

### Documentacao De Arquitetura/Produto

Docs atualizados/criados:

- `docs/architecture/product-system-overview.md`
- `docs/architecture/adventure-progression-rank-missions.md`
- `docs/architecture/adventure-section-runner-and-hero-loop.md`
- `docs/architecture/README.md`
- `docs/PARITY-AUDIT-EXECUTION.md`
- `CLAUDE.md`

O `README.md` de architecture agora separa:

```txt
Product Contracts
Platform Architecture
Reading Order For Agents
```

## Arquivos Principais Alterados

Backend:

- `backend/apps/adventure/grading.py`
- `backend/apps/adventure/hero.py`
- `backend/apps/adventure/services.py`
- `backend/apps/adventure/views.py`
- `backend/apps/adventure/stats.py`
- `backend/apps/progress/models.py`
- `backend/apps/progress/services.py`
- `backend/apps/progress/migrations/0010_dailygoalactivity.py`
- `backend/apps/goals/selectors.py`
- `backend/apps/learning/services.py`

Shared-core:

- `packages/shared-core/src/types/adventure/index.ts`
- `packages/shared-core/src/types/content/index.ts`
- `packages/shared-core/src/services/adventureService.ts`
- `packages/shared-core/src/hooks/adventure/useAdventurePhaseRunner.ts`
- `packages/shared-core/src/hooks/adventure/useAdventureSectionRunner.ts`
- `packages/shared-core/src/theme/progressionTheme.ts`
- `packages/shared-core/src/theme/index.ts`
- `packages/shared-core/src/constants/strings/{pt-BR,en,de-DE}.ts`

Web:

- `web/src/screens/AdventureChapterRunnerScreen/**`
- `web/src/screens/AdventureCollectionScreen/**`
- `web/src/screens/ProfileScreen/**`

Mobile:

- `mobile/src/screens/AdventureChapterRunnerScreen/**`
- `mobile/src/screens/AdventureCollectionScreen/**`
- `mobile/src/screens/ProfileScreen/**`

Docs:

- `docs/architecture/product-system-overview.md`
- `docs/architecture/adventure-progression-rank-missions.md`
- `docs/architecture/adventure-section-runner-and-hero-loop.md`
- `docs/architecture/README.md`
- `docs/PARITY-AUDIT-EXECUTION.md`

## Validacoes Que Ja Passaram

Foram rodados e passaram:

```bat
cd backend
py manage.py check
py manage.py makemigrations --check --dry-run
py manage.py migrate progress

cd packages\shared-core
npm run typecheck
npm run build

cd web
npm run typecheck
npm run build

cd mobile
npm run typecheck
```

## Pontos Importantes Para Nao Quebrar

- Nao colocar regra de XP/HP/rank/missao em web/mobile.
- Nao criar fetch direto em componente.
- Nao hardcodar texto visivel; usar `STRINGS`.
- Nao mexer em `frontend-web/` salvo referencia/QA.
- Se mexer em seed da aventura, ler `docs/architecture/adventure-seeds.md`.
- Se mexer em progressao/rank/missoes, ler:
  - `docs/architecture/product-system-overview.md`
  - `docs/architecture/adventure-progression-rank-missions.md`
  - `docs/architecture/adventure-section-runner-and-hero-loop.md`

## Proximos Passos Recomendados

1. Mostrar `section_result` e `phase_grade` visualmente no runner web/mobile.
   - Usar `getMissionGradeTheme`.
   - Nao calcular grade no frontend.

2. Criar sistema real de missoes no backend.
   - Tipos: diaria, semanal, aventura.
   - Missoes devem exigir tempo/esforco real, nao checklist facil.
   - Missoes devem usar fatos do backend: phase_grade, section_result,
     HP final, streak, daily activity, word mastery.

3. Criar payload/endpoint de missoes em shared-core.
   - Tipos em `packages/shared-core/src/types/**`.
   - Servico em `packages/shared-core/src/services/**`.
   - Hook compartilhado se web/mobile usarem mesmo fluxo.

4. Criar UI de missoes.
   - Web/mobile render-only.
   - Provavelmente em perfil/home/aventura, mas decidir com cuidado.

5. Evoluir rank global para nao depender so de XP.
   - Futuro: XP minimo + qualidade recente.
   - Exemplo: rank promotion exige media B/A recente e nenhuma fase F recente.

6. Melhorar historico visual para diferenciar fontes.
   - Hoje history marca completado e count.
   - Pode futuramente mostrar `study`, `adventure_section`, `adventure_phase`.
   - Se adicionar texto visivel, strings em pt/en/de.

7. Rodar QA manual.
   - Completar primeira secao da aventura e confirmar:
     - streak atualiza;
     - historico marca o dia;
     - HP preview/perda funciona;
     - `section_result` vem no response.
   - Completar fase e confirmar:
     - `phase_grade`;
     - XP por grade;
     - rank progress;
     - chests/items continuam.

## Nota Para O Proximo Codex

Este arquivo e temporario. Depois de ler, apague `continua.md`.
