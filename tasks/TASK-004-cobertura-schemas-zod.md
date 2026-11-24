# TASK-004 — Completar a cobertura unitária dos schemas Zod

```yaml
id: TASK-004
title: Completar a cobertura unitária dos schemas Zod
status: in-progress
owner: EPMDEVTECH
spec: SPEC-001
profile: default
created: 2026-11-23
updated: 2026-11-24
```

## Defeito

O CA-03 exige cobertura unitária dos schemas Zod de frontmatter, formulário e galeria. A suíte atual usa Zod diretamente nos testes de frontmatter. O formulário usa um schema Zod no componente e tem cobertura de fluxo em Playwright. Os testes unitários da galeria verificam propriedades do inventário, sem passar por um schema Zod. [SPEC-001](../specs/SPEC-001-site-institucional.md) · [TASK-001](TASK-001-desenvolvimento-site-aceff.md)

## Escopo e aceite

- [x] Tornar o schema do formulário acessível à suíte unitária, preservando as validações existentes no formulário.
- [x] Validar a galeria com um schema Zod coerente com o formato e as categorias do inventário existente.
- [x] Cobrir dados válidos e inválidos para formulário e galeria em Vitest. Usar entradas sintéticas para os casos inválidos.
- [x] Manter os testes de frontmatter e de fluxo da galeria e do formulário passando, além de lint, tipos e build.
- [x] Atualizar a evidência do CA-03 e preparar a correção para revisão na [REV-003](../reviews/REV-003-cobertura-schemas-zod.md).

## Handoff

- **Estado:** cobertura implementada e verificada na `develop` local. Revisão independente G5 pendente.
- **Feito:** schema do formulário extraído com as regras existentes. O schema da galeria valida o inventário na suíte unitária e no build.
- **Evidências:** 40 testes unitários passaram em seis arquivos, incluindo 12 do formulário e 12 da galeria. As duas suítes E2E passaram com 55 testes cada. Lint, formatação, tipos, build e dry-run do Wrangler passaram. Uma cópia temporária com inventário sintético usando a categoria `Todos` foi rejeitada antes de gerar os posts.
- **Arquivos de referência:** `src/features/home/enrollment-schema.ts`, `src/content/schemas/gallery.ts`, `scripts/validate-content.ts`, `tests/unit/enrollment.test.ts` e `tests/unit/gallery.test.ts`.
- **Pendências:** o parecer humano da REV-003 condiciona o fechamento da TASK-004 e a verificação da SPEC-001.
- **Próximo passo:** apresentar a correção com a evidência revalidada em 2026-11-24 e registrar o parecer humano na [REV-003](../reviews/REV-003-cobertura-schemas-zod.md).
