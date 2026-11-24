# REV-002 — Configuração de assets estáticos no Wrangler

```yaml
id: REV-002
task: TASK-003
spec: SPEC-001
type: code
reviewer: pending
author: Codex
date: 2026-11-23
result: pending
```

## Alteração para revisão

Compare `eef754a` com o commit que inclui esta revisão. A única alteração de execução é a remoção de `assets.binding` em `wrangler.jsonc`. O Worker entrega os arquivos de `dist` com as regras de roteamento existentes. [TASK-003](../tasks/TASK-003-wrangler-assets-estaticos.md) · [SPEC-001](../specs/SPEC-001-site-institucional.md)

## Evidências

- Build e dry-run do Wrangler 3.114.17 concluíram com código 0 usando a configuração do repositório.
- O emulador retornou HTTP 200 para as quatro páginas, sitemap e robots.txt. O artigo direto incluiu corpo pré-renderizado e metadados Open Graph. `/noticias/` redirecionou para `/noticias` com HTTP 307.
- O emulador usou a data de compatibilidade `2025-07-18`, anterior à data configurada de `2026-11-23`. A verificação no ambiente de produção consta no [checklist de release](../docs/RELEASE-1.0.0.md).

## Parecer independente G5

- [ ] Conferir a alteração de configuração e as evidências do build e do roteamento.
- [ ] Registrar o nome do revisor, a data e o resultado.
