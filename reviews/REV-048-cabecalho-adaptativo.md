# REV-048 — Cabeçalho adaptativo com efeito fosco e acabamento dourado

```yaml
id: REV-048
task: TASK-051
spec: SPEC-047
type: [design, code, qa]
reviewer: Elessandro / EPMDEVTECH
author: Implementação assistida (opencode)
date: 2026-12-16
result: approved
```

> A aprovação G5 foi concedida por Elessandro / EPMDEVTECH em 2026-12-16. Este
> registro reúne o candidato, as evidências e o aceite humano.

## 1. Escopo revisado

| Item | Artefato |
| --- | --- |
| Discovery / Design / Spec | [DISC-042](../specs/DISC-042-navegacao-adaptativa.md) · [DESIGN-043](../specs/DESIGN-043-cabecalho-adaptativo.md) · [SPEC-047](../specs/SPEC-047-cabecalho-adaptativo.md) |
| Tarefa | [TASK-051](../tasks/TASK-051-cabecalho-adaptativo.md) |
| Componente | [Header.tsx](../src/components/layout/Header.tsx) |
| Estilos e tokens | [globals.css](../src/styles/globals.css) |
| Regressões novas | [header-adaptive.spec.ts](../tests/e2e/header-adaptive.spec.ts) |
| Regressão ajustada | [formation.spec.ts](../tests/e2e/formation.spec.ts) — folga da âncora considera a altura corrente do cabeçalho |
| Evidências | [testes.txt](../docs/audits/header-adaptive/testes.txt) · [métricas after](../docs/audits/header-adaptive/after/metrics.json) · [baseline](../docs/audits/header-adaptive/baseline/metrics.json) |
| Capturas | `docs/audits/header-adaptive/after/` (7 viewports × 6 rotas, topo e compacto) |
| Build local | `index-DRA2MCyT.js` · `index-DfaeY53s.css`; 8 páginas pré-renderizadas em `dist` |

## 2. Design review

| Item | Conformidade | Observação |
| --- | --- | --- |
| Estados `default` e `compact` | conforme | Atributo `data-state` e altura 72/60 px (mobile) e 88/64 px (desktop) |
| Escudo e marca | conforme | Escudo reduz de 52 para 42 px no desktop e de 40 para 34 px no mobile (proporção ~80%) |
| Superfície fosca e fallback | conforme | `backdrop-filter` 10/14 px, saturação 120%/125%; `@supports not` usa branco sólido |
| Linha dourada e foco | conforme | `::after` de 1 px com opacidade 0,5 no compacto; links ativos em bordô com linha dourada |
| CTA e alvos de toque | conforme | Texto, destino `/matriculas` e área ≥ 44 px preservados |
| Responsividade | conforme | Capturas de 320 a 2560 px sem overflow horizontal |
| Movimento reduzido | conforme | Transições removidas e troca de estado preservada |

## 3. Code review

| Item | Conformidade | Observação |
| --- | --- | --- |
| Atende à SPEC-047 | conforme | RF-01 a RF-10 cobertos por testes e capturas |
| Escopo respeitado | conforme | Somente Header, tokens/estilos, testes e documentação da tarefa |
| Padrões do projeto | conforme | React 19 + Vite 6 nativos, sem dependências novas; lint, Prettier, TypeScript e auditoria estática |
| Desempenho e progressividade | conforme | Um único `IntersectionObserver`; sem polling nem animação contínua de blur; sem IO permanece `default` |
| Menu mobile e foco | conforme | Abertura, foco no primeiro link, Escape, retorno de foco e suspensão do estado enquanto aberto |
| Scroll Reveal | conforme | Header permanece fora de `#main-content` e não recebe atributos de revelação |
| Documentação e rastreabilidade | conforme | SPEC, TASK, REV, PROJECT, knowledge/stack e CHANGELOG atualizados |

## 4. Achados e decisões

| ID | Severidade | Descrição | Resolução |
| --- | --- | --- | --- |
| A-01 | informativo | A SPEC descreve sentinelas `start` (80 px) e `end` (24 px); a implementação usa as classes `site-header-sentinel--compact` e `site-header-sentinel--restore`. | Mesma semântica do contrato: o sentinela `--compact` sai da viewport em 80 px e o `--restore` determina o retorno em 24 px. |
| A-02 | informativo | A suíte existente de Formação exigia folga fixa ≤ 16 px entre cabeçalho e `#formacao`. Com o cabeçalho compacto, a reserva estável de 100 px deixa folga maior, ainda acima do destino. | O critério passou a derivar a folga do `scroll-padding-top` menos a altura corrente do cabeçalho, preservando a garantia de que o destino não fica sob o Header. [formation.spec.ts](../tests/e2e/formation.spec.ts) |
| A-03 | informativo | No Chromium local, declarar `-webkit-backdrop-filter` após `backdrop-filter` fez o Lightning CSS emitir apenas a variante prefixada, que não é aplicada pelo navegador. | A fonte mantém apenas `backdrop-filter`; o build gerou as duas formas e o valor computado passou a ser `blur(10px/14px) saturate(...)`. |

Nenhum achado bloqueante conhecido na revisão técnica de implementação.

## 5. Verificação (G4)

| Verificação | Resultado |
| --- | --- |
| `pnpm lint`, `pnpm format:check`, `pnpm typecheck`, `pnpm audit:design` | exit 0 |
| `pnpm test` | 9 arquivos, 63 testes passaram |
| `pnpm build` | 8 páginas, sitemap e robots gerados |
| `pnpm test:e2e tests/e2e/header-adaptive.spec.ts` | 43 passaram, 2 pulados, 0 falhas |
| `pnpm test:e2e` (suíte completa) | 451 passaram, 214 pulados, 0 falhas |
| Capturas/métricas | 42 entradas em 7 viewports e 6 rotas; sem erros de console ou overflow; CLS ≤ 0,008 nas amostras |

## 6. G5

- [x] Critérios de aceite e QA verificados com evidências registradas.
- [x] Aceite humano de design e qualidade por Elessandro / EPMDEVTECH em 2026-12-16.
- [x] TASK-051 atualizada para `done` e SPEC-047 para `verified`.

**Resultado:** `approved` — aceite G5 concedido por Elessandro / EPMDEVTECH em 2026-12-16. Commit autorizado; sem merge, push ou deploy.
