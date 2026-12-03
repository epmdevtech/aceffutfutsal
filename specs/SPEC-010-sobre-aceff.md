# SPEC-010 — Refatorar a seção Sobre a ACEFF

```yaml
id: SPEC-010
status: verified
owner: EPMDEVTECH
approvers: [Elessandro / EPMDEVTECH]
created: 2026-11-25
discovery: DISC-010
design: DESIGN-010
adrs: [ADR-0002]
related: [TASK-013]
```

| ID | Critério de aceite |
| --- | --- |
| CA-01 | Preservar `#sobre` e reproduzir o cabeçalho de duas colunas com a quebra de título e o texto do brief. Usar fonte e tokens existentes em estilos locais. |
| CA-02 | Reproduzir a superfície contínua com foto do acervo dos idealizadores e painel bordô. Usar os textos fornecidos para Ironei e Joel, com divisores e sem dados biográficos inferidos. |
| CA-03 | Renderizar os três pilares abertos e duas figuras 5:3 distintas, com os textos e legendas do brief. Preservar as regiões relevantes no enquadramento, sem modificar originais. |
| CA-04 | Validar visualmente só a seção em desktop, tablet e celular. Checar carregamento, erros de console, overflow, ordem semântica e contraste. Rodar tipagem e lint pertinente. |
| CA-05 | Manter as demais seções, configurações e ativos. Fazer a entrega local, com evidências de Playwright e revisão humana pendente. |

G3 registrado a partir do pedido explícito de implementação do brief de Elessandro / EPMDEVTECH. A publicação desta composição exige autorização de uso das fotografias. A orientação específica de composição substitui a orientação de proporção integral do DESIGN-006 somente para as três fotos em `#sobre`.

Aceite G5 da entrega integrada registrado na [REV-012](../reviews/REV-012-sobre-aceff.md).

A autorização da Aceffut para uso público das três fotografias de Sobre foi confirmada por Elessandro / EPMDEVTECH em 2026-12-03. [Registro da autorização](../reviews/REV-012-sobre-aceff.md)
