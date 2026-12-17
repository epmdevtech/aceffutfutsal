# SPEC-054 — Cinco findings do Impeccable na Home

```yaml
id: SPEC-054
title: Cinco findings do Impeccable na Home
status: verified
owner: EPMDEVTECH
approvers: [Elessandro / EPMDEVTECH]
created: 2026-12-17
updated: 2026-12-17
approved_at: 2026-12-17
discovery: DISC-049
design: DESIGN-050
adrs: [ADR-0002, ADR-0004]
tasks: [TASK-059]
```

## Contexto e escopo

A Home teve cinco findings no detector Impeccable 4.13.16. Corrigir a Hero, o rótulo geográfico do Header e os três textos indicados do Footer conforme [DISC-049](DISC-049-impeccable-home.md) e [DESIGN-050](DESIGN-050-impeccable-home.md). A entrega é local na `develop`. Outras rotas, dependências, arquitetura e publicação ficam fora do escopo.

## Requisitos

| ID | Requisito |
| --- | --- |
| RF-01 | Remover “Aceffut · Toledo, PR” e os estilos exclusivos do eyebrow. Reequilibrar o respiro interno da Hero, mantendo suas três linhas visuais, o H1 “Do primeiro drible à alta competição.” no DOM e na árvore de acessibilidade, a descrição, o CTA, a foto e a geometria dourada. |
| RF-02 | Renderizar o rótulo “Toledo · Paraná” com 14 px no desktop normal a partir de 1280 px e 12 px no desktop compacto, tablet e celular. Preservar escudo, navegação, CTA, efeito fosco e comportamento adaptativo, sem redução por escala. |
| RF-03 | Aplicar o creme institucional `#F2EFEC` à orientação, aos direitos autorais e ao texto que antecede o link de crédito, por meio de token local e seletores semânticos. Preservar o link dourado, o fundo `#420609`, o layout, o escudo, os divisores, a geometria e o retorno ao topo. |
| RNF-01 | Aplicar os ajustes compartilhados apenas na Home, no HTML estático e no React. Preservar os outros usos do texto atenuado. Manter React/Vite/TypeScript, Tailwind, CSS e o sistema de movimento vigentes. |
| RNF-02 | Manter contraste mínimo de 4,5:1 nos textos comuns afetados, foco, navegação por teclado, nome acessível e reflow. Entrega sem commit, push, deploy ou nova dependência. |

## Critérios de aceite

| ID | Verificação |
| --- | --- |
| CA-01 | Playwright a 390 × 844 e 1440 × 900 confirma ausência do eyebrow, H1 único e texto semântico exato, três linhas visuais e preservação de CTA, foto e contornos. |
| CA-02 | Playwright confirma tamanho computado e ausência de escala do rótulo geográfico em repouso e em modo compacto a 390, 768 e 1440 px. Verificar escudo, navegação, CTA, foco, efeito fosco e retorno ao estado normal. |
| CA-03 | Medir as cores dos três textos e o fundo do Footer, calcular o contraste e verificar o link de crédito, escudo, divisores, geometria e retorno ao topo. Conferir ausência de overflow nas duas larguras de referência e reflow com o zoom previsto no design. |
| CA-04 | Executar build, verificações de código aplicáveis e regressão Playwright direcionada. Confirmar o HTML da Home com JavaScript desabilitado e o isolamento das mudanças compartilhadas em uma rota de controle. |
| CA-05 | Na porta 5219, reexecutar `npx impeccable detect http://localhost:5219/` exclusivamente na Home. Comparar com os cinco findings da linha de base e buscar zero ocorrências. Se houver findings remanescentes, registrar a ocorrência e investigar apenas o recorte autorizado. Usar Colorize e Polish quando disponíveis. |

## Riscos e dependências

- O rótulo ampliado pode disputar espaço com os controles em larguras estreitas. Verificar reflow e ajustar o espaçamento tipográfico apenas da identificação geográfica da Home.
- Header e Footer são compartilhados. Confirmar o mesmo escopo no HTML público e após o carregamento do React.
- A porta registrada 5219 está ativa. Confirmar que o serviço responde com os assets do candidato antes dos retestes.

## Handoff do G3

Elessandro / EPMDEVTECH respondeu “aprovo” em 17/12/2026 ao pedido de aceite da SPEC-054. G1, G2 e G3 aprovados. A [TASK-059](../tasks/TASK-059-impeccable-home.md) segue para implementação e QA.

O G4 foi concluído no candidato local e Elessandro / EPMDEVTECH aprovou o G5 em 17/12/2026. [REV-055](../reviews/REV-055-impeccable-home.md#aceite-g5)
