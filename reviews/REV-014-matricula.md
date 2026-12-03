# REV-014 — Interesse em matrícula

```yaml
id: REV-014
task: TASK-015
spec: SPEC-012
type: design+code
reviewer: Elessandro / EPMDEVTECH
author: Codex
date: 2026-11-25
result: approved
reviewed_at: 2026-12-03
```

- [x] Comparação com a imagem indicada. A 1440 px, o painel mede 1160 px, começa em y=104 px e divide-se em 600 e 560 px. A altura de 703 px acomoda os textos finais, mais longos que os da referência.
- [x] Capturas isoladas em 320, 390, 768, 1024 e 1440 px. Painéis integrados, com empilhamento no celular. CTA e cópia com alvos de pelo menos 44 px. Foco de teclado visível e ausência de overflow e erros de console.
- [x] Contraste de 12,00:1 no branco sobre bordô, 9,95:1 no texto suave sobre bordô, 11,04:1 no CTA e 5,53:1 nas descrições.
- [x] 12 casos Playwright. Link para o URL oficial em aba separada com `window.opener` nulo, destino interceptado para validar a navegação sem depender de serviço externo. Cópia integral, anúncio do resultado, seleção em falha e encaminhamento da categoria conferidos.
- [x] Build de prévia, TypeScript, ESLint e Prettier dos arquivos pertinentes.
- [x] Aceite humano G5 registrado em 2026-12-03.

Capturas e medições na [TASK-015](../tasks/TASK-015-matricula.md).

## Aceite de 2026-12-03

Elessandro / EPMDEVTECH aprovou em conversa o escopo apresentado para a revisão do candidato local 1.0.0. Aceite da seção de interesse em matrícula e de seu contato institucional no recorte local apresentado. [Registro do lote](../.sdd/28-pareceres-candidato-publico.md) · [QA integrado](REV-033-regressao-integrada.md)
