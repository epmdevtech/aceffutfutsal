# Handoff — 2026-12-16 — TASK-051

```yaml
task: TASK-051
spec: SPEC-047
from: Implementação e QA (opencode)
to: Elessandro / EPMDEVTECH
state: concluída
```

## Feito

- Implementado o cabeçalho adaptativo no `Header` com estados `default`/`compact`, sentinelas em 80/24 px, histerese e um único `IntersectionObserver`.
- Adicionados tokens e regras em `globals.css`: alturas 72/60 px e 88/64 px, escudo reduzido, fundo translúcido com `backdrop-filter`, fallback `@supports`, sombra, linha dourada, foco visível e movimento reduzido.
- Preservados menu mobile, Escape, foco, CTA, rotas ativas, âncoras, voltar ao topo e isolamento do Scroll Reveal.
- Adicionada a regressão `tests/e2e/header-adaptive.spec.ts` e ajustada a folga da âncora em `formation.spec.ts` para a altura corrente do cabeçalho.
- Capturados baseline e resultado em `docs/audits/header-adaptive/` (7 viewports × 6 rotas).
- Verificações verdes: lint, format, typecheck, audit:design, Vitest (63), build e Playwright completo (451 passaram, 214 pulados).

## Não feito / pendente

- Push, merge e deploy não foram executados por ausência de autorização explícita.
- O G5 foi aprovado por Elessandro / EPMDEVTECH em 2026-12-16; TASK-051 está `done` e SPEC-047 `verified`.

## Decisões tomadas

| Decisão | Onde está registrada |
| --- | --- |
| Manter `position: fixed` com reserva estável de `--header-height` e reduzir apenas a superfície no compacto | DESIGN-043 / SPEC-047 |
| Sentinelas fora do fluxo em 80 px (ativação) e 24 px (restauração), com histerese entre ambos | SPEC-047 |
| Fallback sem `IntersectionObserver` (`default`), sem `backdrop-filter` (branco sólido) e sem JavaScript (HTML estático) | SPEC-047 |
| Ajustar a tolerância de folga da âncora de Formação ao cabeçalho compacto | REV-048, achado A-02 |

## Risco e decisões abertas

- A referência de `scroll-padding-top` continua baseada na altura reservada (`--header-height`); no estado compacto, âncoras ficam com folga maior que 16 px, sem cobrir o destino.
- O container de prévia foi servido em `http://localhost:5219` para o aceite; o Caddy local não estava ativo.

## Próximo passo

1. Se houver autorização, enviar o commit para `develop` e acompanhar CI e Quality.
2. Somente com autorização explícita, preparar merge, push na `main` e deploy.

## Arquivos tocados

- `src/components/layout/Header.tsx`
- `src/styles/globals.css`
- `tests/e2e/header-adaptive.spec.ts`
- `tests/e2e/formation.spec.ts`
- `docs/audits/header-adaptive/capture.mjs`
- `docs/audits/header-adaptive/baseline/`
- `docs/audits/header-adaptive/after/`
- `docs/audits/header-adaptive/testes.txt`
- `docs/audits/header-adaptive/HANDOFF.md`
- `specs/DISC-042-navegacao-adaptativa.md`
- `specs/DESIGN-043-cabecalho-adaptativo.md`
- `specs/SPEC-047-cabecalho-adaptativo.md`
- `tasks/TASK-051-cabecalho-adaptativo.md`
- `reviews/REV-048-cabecalho-adaptativo.md`
- `PROJECT.md`
- `knowledge/stack.md`
- `CHANGELOG.md`

## Contexto mínimo para retomar

- Comandos úteis: `pnpm build`, `pnpm test:e2e tests/e2e/header-adaptive.spec.ts`, `pnpm test:e2e`, `node docs/audits/header-adaptive/capture.mjs after`.
- Armadilhas encontradas: manter apenas `backdrop-filter` no CSS fonte para o Lightning CSS emitir as duas formas; aguardar a transição de 280 ms antes de medir estilos; o Playwright usa `reuseExistingServer: false` na porta 5219; o menu móvel anima por 150 ms antes da altura final do painel.
- Onde parou exatamente: implementação e QA concluídos; aguardando revisão independente e aceite humano do G5.
