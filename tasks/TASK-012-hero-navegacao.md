# TASK-012 — Implementar hero e navegação institucional

```yaml
id: TASK-012
status: done
spec: SPEC-009
owner: EPMDEVTECH
profile: default
created: 2026-11-24
updated: 2026-11-25
```

1. [x] Registrar a referência, as medidas e as capturas de linha de base.
2. [x] Implementar cabeçalho, navegação, hero, faixa institucional e tipografia.
3. [x] Atualizar testes afetados pelo novo cabeçalho e pelos novos textos aprovados.
4. [x] Comparar doze viewports, validar acessibilidade e executar lint, tipos, conteúdo, auditoria, testes e build.
5. [x] Registrar resultados na auditoria e disponibilizar a prévia local.
6. [x] Registrar o aceite humano G5 da entrega local.

## Definition of Ready

- [x] G1 a G3 registrados a partir do brief e da referência aprovados pelo responsável. [DISC-009](../specs/DISC-009-hero-navegacao.md) · [DESIGN-009](../specs/DESIGN-009-hero-navegacao.md) · [SPEC-009](../specs/SPEC-009-hero-navegacao.md)
- [x] Linha de base `bf02f89`, referência visual, acervo local e métodos de verificação disponíveis.

## Evidências e handoff

Capturas antes em `/tmp/aceff-task012/before/`; capturas depois em `/tmp/aceff-task012/after/`. Resultados consolidados em [auditoria](../docs/audits/HERO_NAVIGATION_REFACTOR.md).

## Handoff — 2026-11-25 — TASK-012

```yaml
task: TASK-012
spec: SPEC-009
from: Codex
to: Elessandro / EPMDEVTECH
state: concluída
```

### Feito

- Cabeçalho, menus, Hero e faixa implementados segundo DESIGN-009.
- QA visual em 12 resoluções; capturas baseline e posteriores inspecionadas.
- `pnpm format:check`, `pnpm lint`, `pnpm typecheck`, `pnpm test`, `pnpm audit:design`, `pnpm build` e `CI=true pnpm test:e2e` concluídos com sucesso na prévia que incluía a jornada da TASK-011. No E2E, 112 testes passaram e 38 foram ignorados conforme os escopos dos casos.
- Elessandro / EPMDEVTECH aprovou o G5 da entrega local e autorizou o commit. [REV-011](../reviews/REV-011-hero-navegacao.md)
- Evidências em [auditoria da seção](../docs/audits/HERO_NAVIGATION_REFACTOR.md).

### Não feito / pendente

- ACEFF confirmar faixa etária, seis etapas e dados da faixa institucional.
- ACEFF confirmar autorização e direitos de imagem para o destaque da foto no Hero.

### Decisões tomadas

| Decisão | Onde está registrada |
| --- | --- |
| Manter a foto real já usada no Hero, com enquadramentos por breakpoint | SPEC-009 / auditoria |
| Aplicar Barlow Condensed localmente e apenas em áreas esportivas aprovadas | DESIGN-009 / auditoria |

### Risco e decisões abertas

- Uso destacado da foto depende da confirmação institucional específica; a reutilização anterior não confirma esse direito.
- As informações etárias e quantitativas foram copiadas do briefing e permanecem sujeitas à confirmação da ACEFF.

### Próximo passo

Obter as confirmações da ACEFF antes da publicação.

### Arquivos tocados

- Componentes e estilos do cabeçalho e Hero; fontes locais.
- Testes Playwright de navegação, título e enquadramento.
- DISC-009, DESIGN-009, SPEC-009, TASK-012, REV-011, auditoria e PROJECT.md.

### Contexto mínimo para retomar

- Capturas posteriores: `/tmp/aceff-task012/after/`; baseline: `/tmp/aceff-task012/before/`.
- Servidor Playwright encerrou após a suíte; a porta de preview estrita registrada para o projeto é 5219.

## Atualização de 2026-12-03

Elessandro / EPMDEVTECH confirmou a autorização da Aceffut para uso público da foto em destaque, a faixa de 5 a 17 anos e as seis categorias do Sub-07 ao Sub-17. [REV-011](../reviews/REV-011-hero-navegacao.md)
