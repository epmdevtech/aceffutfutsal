# REV-003 — Cobertura dos schemas Zod

```yaml
id: REV-003
task: TASK-004
spec: SPEC-001
type: code
reviewer: pending
author: Codex
date: 2026-11-23
result: pending
```

## Alteração para revisão

Use o commit `6444e4f` como base para revisar a alteração da TASK-004 na `develop`. O formulário e sua suíte unitária importam o mesmo `EnrollmentSchema`. O schema da galeria valida o inventário no Vitest e em `pnpm validate:content`, antes de gerar os posts. [TASK-004](../tasks/TASK-004-cobertura-schemas-zod.md) · [SPEC-001](../specs/SPEC-001-site-institucional.md)

## Evidências

- Vitest aprovou 40 testes em seis arquivos. As suítes do formulário e da galeria têm 12 casos cada, incluindo entradas sintéticas inválidas.
- O comando de validação de conteúdo rejeitou um inventário sintético com um item na categoria `Todos` e interrompeu a geração dos posts.
- Lint, Prettier, tipos, build de produção e dry-run do Wrangler passaram.
- Playwright aprovou 55 testes em cinco larguras no cenário com WhatsApp fictício e 55 no cenário com Instagram como alternativa.
- Em 2026-11-24, os 40 testes unitários, o lint, a formatação, a checagem de tipos e o build passaram novamente na `develop` local. O build gerou as quatro páginas HTML, o sitemap e o robots.txt.

## Parecer independente G5

- [ ] Conferir a cobertura do CA-03 e a integração da validação ao build.
- [ ] Registrar o nome do revisor, a data e o resultado.
