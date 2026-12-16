# TASK-051 — Implementar o cabeçalho adaptativo com acabamento dourado

```yaml
id: TASK-051
title: Implementar o cabeçalho adaptativo com acabamento dourado
status: done
owner: EPMDEVTECH
spec: SPEC-047
profile: default
created: 2026-12-16
updated: 2026-12-16
```

## 1. Objetivo

Implementar os estados `default` e `compact` do cabeçalho global com efeito
fosco, acabamento dourado, histerese, responsividade, acessibilidade e
progressividade, preservando navegação, CTA, menu mobile, Scroll Reveal, Hero e
voltar ao topo. [SPEC-047](../specs/SPEC-047-cabecalho-adaptativo.md) ·
[DESIGN-043](../specs/DESIGN-043-cabecalho-adaptativo.md)

## 2. Escopo

**Arquivos/áreas afetadas:**

- `src/components/layout/Header.tsx` — estado, sentinelas e observador.
- `src/styles/globals.css` — tokens, estados, fallback, responsividade e a11y.
- `tests/e2e/header-adaptive.spec.ts` — regressões do comportamento novo.
- `docs/audits/header-adaptive/` — capturas e métricas antes/depois.
- Documentação SDD (`DISC-042`, `DESIGN-043`, `SPEC-047`, `TASK-051`, `REV-048`, `PROJECT.md`, `knowledge/stack.md`, `CHANGELOG.md`).

**Fora do escopo:** rotas, textos, CTA, rodapé, Hero, Scroll Reveal, gerador,
dependências, deploy, merge e push.

## 3. Passos

1. Criar sentinelas e controlador no `Header` com um único observador.
2. Adicionar tokens e estados no CSS com transições explícitas, fallback e
   movimento reduzido.
3. Preservar menu mobile, foco, Escape e âncoras.
4. Escrever os testes Playwright e revisar o HTML estático gerado.
5. Rodar lint, formatação, typecheck, auditoria, Vitest, build e E2E.
6. Registrar capturas, métricas e evidências; atualizar docs e handoff.

## 4. Critérios de aceite (herdados da SPEC)

- [x] CA-01 — Estado padrão no topo
- [x] CA-02 — Estado compacto após 80 px
- [x] CA-03 — Histerese entre 24 e 80 px
- [x] CA-04 — Links ativos, hover e CTA
- [x] CA-05 — Menu mobile suspende o estado
- [x] CA-06 — Âncoras e voltar ao topo
- [x] CA-07 — Fallback sem IO, sem JS e sem overflow
- [x] CA-08 — Reduced motion, console limpo e verificações

> Verificação concluída e aceite G5 aprovado por Elessandro / EPMDEVTECH em
> 2026-12-16, registrado na [REV-048](../reviews/REV-048-cabecalho-adaptativo.md).

## 5. Plano de verificação

| Critério | Como verificar | Comando/evidência |
| --- | --- | --- |
| CA-01 a CA-03 | Playwright em 390 e 1440, atributo e estilos computados | `pnpm test:e2e tests/e2e/header-adaptive.spec.ts` |
| CA-04 a CA-06 | Playwright de links, CTA, menu, âncora e topo | mesmo spec |
| CA-07 | Init script sem IO e contexto sem JavaScript | mesmo spec |
| CA-08 | Reduced motion, console, lint, typecheck, build | `pnpm lint`, `pnpm format:check`, `pnpm typecheck`, `pnpm audit:design`, `pnpm test`, `pnpm build` |

## 6. Evidências

- Baseline: `docs/audits/header-adaptive/baseline/metrics.json` e capturas.
- Depois: `docs/audits/header-adaptive/after/metrics.json` e capturas.
- Testes: `docs/audits/header-adaptive/testes.txt`.
- Resultado: lint, format, typecheck, audit:design, Vitest (63), build e
  Playwright completo (451 passaram, 214 pulados) verdes.
- Revisão: [REV-048](../reviews/REV-048-cabecalho-adaptativo.md) (G5 pendente).

## 7. Dependências

- [x] SPEC-047 aprovada, DESIGN-043 e DISC-042 registrados.
- [x] Porta 5219 estrita disponível e build local servido.

## 8. Suposições

> ⚠️ Suposição: a missão citou Astro porque desconhecia a stack local; o
> projeto real usa React 19 + Vite 6 e o SDD manda a estrutura real prevalecer.
> Impacto se incorreta: nenhuma migração foi feita e a solução é nativa em
> qualquer caso.

> ⚠️ Suposição: os limites 80 px / 24 px e a duração 280 ms da missão foram
> adotados como aprovados; ajustáveis por tokens sem mudar o contrato.

## 9. Handoff

Preenchido ao final em `docs/audits/header-adaptive/HANDOFF.md` e no resumo da
sessão.
