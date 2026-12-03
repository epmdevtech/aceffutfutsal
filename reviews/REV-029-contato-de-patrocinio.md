# REV-029 — Contato de patrocínio

- [SPEC-028](../specs/SPEC-028-contato-de-patrocinio.md)
- [TASK-031](../tasks/TASK-031-contato-de-patrocinio.md)
- [DESIGN-027](../specs/DESIGN-027-contato-de-patrocinio.md)
- G5 aprovado por Elessandro / EPMDEVTECH em 2026-12-03.

## Evidências de QA

- O bloco abaixo da vitrine orienta a pedir o contato da pessoa responsável pelos apoios. A prévia respondeu HTTP 200 em `localhost` e IPv6. [Prévia de Apoiadores](http://localhost:5219/apoiadores#patrocinio)
- A inspeção dos builds confirmou a instrução e o rótulo no HTML e no JavaScript da prévia. O build público apresenta “Seja um apoiador” com destino a `/matriculas`.
- O Chromium verificou a abertura por teclado em nova aba, o isolamento de `window.opener` e a presença do link no HTML com JavaScript desativado. O teste intercepta a abertura do perfil institucional.
- A conferência visual cobriu 320, 390, 768, 1440 e 1920 px. O botão teve pelo menos 46 px de altura, o contraste mínimo de texto foi 4,97:1, o contorno de foco teve 11,05:1 e a página ficou sem rolagem horizontal. Capturas de 390 e 1440 px e logs em `.sdd/evidencias/contato-de-patrocinio/`.
- TypeScript, ESLint, Prettier, auditoria de design e os 53 casos Vitest passaram. A rodada completa de Home e Apoiadores na prévia teve 72 casos aprovados, com 13 exclusões esperadas por modo e largura.
- O build público teve 65 casos distintos aprovados de Home e Apoiadores, em cinco larguras. A rodada ampla original foi interrompida durante os casos de desktop. O recorte de Apoiadores e acesso pela Home passou, e duas execuções de desktop completaram a cobertura. Evidências nos logs do Playwright em `.sdd/evidencias/contato-de-patrocinio/`.

## Aceite de 2026-12-03

Elessandro / EPMDEVTECH aprovou em conversa o escopo apresentado para a revisão do candidato local 1.0.0. Aceite da orientação de patrocínio na prévia e da captação vigente no build público. [Registro do lote](../.sdd/28-pareceres-candidato-publico.md) · [QA integrado](REV-033-regressao-integrada.md)
