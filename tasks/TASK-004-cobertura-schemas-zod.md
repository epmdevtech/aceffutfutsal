# TASK-004 — Completar a cobertura unitária dos schemas Zod

```yaml
id: TASK-004
title: Completar a cobertura unitária dos schemas Zod
status: ready
owner: EPMDEVTECH
spec: SPEC-001
profile: default
created: 2026-11-23
updated: 2026-11-23
```

## Defeito

O CA-03 exige cobertura unitária dos schemas Zod de frontmatter, formulário e galeria. A suíte atual usa Zod diretamente nos testes de frontmatter. O formulário usa um schema Zod no componente e tem cobertura de fluxo em Playwright. Os testes unitários da galeria verificam propriedades do inventário, sem passar por um schema Zod. [SPEC-001](../specs/SPEC-001-site-institucional.md) · [TASK-001](TASK-001-desenvolvimento-site-aceff.md)

## Escopo e aceite

- [ ] Tornar o schema do formulário acessível à suíte unitária, preservando as validações existentes no formulário.
- [ ] Validar a galeria com um schema Zod coerente com o formato e as categorias do inventário existente.
- [ ] Cobrir dados válidos e inválidos para formulário e galeria em Vitest. Usar entradas sintéticas para os casos inválidos.
- [ ] Manter os testes de frontmatter e de fluxo da galeria e do formulário passando, além de lint, tipos e build.
- [ ] Atualizar a evidência do CA-03 e encaminhar a correção para revisão.

## Handoff

- **Estado:** pronta para implementação, vinculada ao CA-03 da SPEC aprovada.
- **Arquivos de referência:** `src/features/home/EnrollmentSection.tsx`, `src/data/gallery.ts`, `tests/unit/schemas.test.ts` e `tests/unit/gallery.test.ts`.
- **Próximo passo:** implementar a cobertura, executar as suítes aplicáveis e registrar os resultados antes de concluir a verificação da SPEC-001.
