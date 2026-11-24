# REV-001 — Site institucional e blog da ACEFF Futsal

```yaml
id: REV-001
task: TASK-001
spec: SPEC-001
type: design+code
reviewer: pending
author: EPMDEVTECH / Codex
date: 2026-11-23
result: pending
```

## Material para revisão

- Workspace da branch `develop` com implementação React, conteúdo editorial, scripts de build, configurações Docker e workflows.
- [DESIGN-001 aprovado](../specs/DESIGN-001-site-institucional.md) e [SPEC-001](../specs/SPEC-001-site-institucional.md).
- Evidências e pendências de QA na [TASK-001](../tasks/TASK-001-desenvolvimento-site-aceff.md).

## Design e acessibilidade

| Item | Evidência para o revisor |
| --- | --- |
| Navegação responsiva | Playwright nas larguras 375, 390, 768, 1366 e 1920 px |
| Teclado e foco | Menu mobile acionado por teclado, FAQ recolhível e lightbox com foco inicial, ciclo de Tab, setas, Esc e retorno à miniatura |
| Interesse em matrícula | Validação com foco em campo inválido, destino sintético interceptado e alternativa pelo Instagram sem número oficial |
| Acessibilidade manual | Leitor de tela e verificação completa de contraste pendentes |

## Código e entrega

- Conferir a renderização do artigo e os metadados na URL direta, a exclusão dos rascunhos e a configuração de build e deploy.
- Revisar o conteúdo institucional com a ACEFF. A publicação dos rascunhos de campeonatos depende de validação editorial.
- Registrar o resultado de G5 após a revisão independente. A aprovação de G2 está registrada no DESIGN-001.
