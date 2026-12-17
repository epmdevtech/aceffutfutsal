# SPEC-055 — Visibilidade contínua das fotos e marcas na Home

```yaml
id: SPEC-055
title: Visibilidade contínua das fotos e marcas na Home
status: verified
owner: EPMDEVTECH
approvers: [Elessandro / EPMDEVTECH]
created: 2026-12-17
updated: 2026-12-17
approved_at: 2026-12-17
discovery: DISC-050
design: DESIGN-051
adrs: [ADR-0002, ADR-0004]
tasks: [TASK-060]
```

## Contexto, objetivo e escopo

Seis imagens na Home foram apontadas pelo Impeccable enquanto estavam carregadas com opacidade 0 no preparo do Scroll Reveal. O objetivo é exibir as imagens desde a preparação, inclusive durante a entrada na viewport. A mudança atualiza apenas o efeito aplicado às fotos secundárias e aos logotipos elegíveis da Home no RF-01 da [SPEC-046](SPEC-046-expansao-scroll-reveal.md). Os outros alvos, a primeira foto da Home, o catálogo, as páginas dedicadas e as configurações do detector ficam fora do escopo. [DISC-050](DISC-050-visibilidade-imagens-home.md) · [DESIGN-051](DESIGN-051-visibilidade-imagens-home.md)

## Requisitos

| ID | Requisito |
| --- | --- |
| RF-01 | Fotos secundárias e marcas elegíveis da Home devem ter opacidade computada 1 antes, durante e após a entrada por rolagem. Identificar as imagens pelos papéis existentes na Home. Preservar a ordem, o recorte, as dimensões e o carregamento. |
| RF-02 | Usar uma única transição de escala de aproximadamente 1,015 para 1, com a curva e durações de 350 ms e 420 ms do efeito existente. Preservar a caixa interativa, os links, os nomes acessíveis e o lightbox. Ao concluir, remover o estado temporário. |
| RF-03 | Aplicar o estado final imediatamente ao foco e na navegação por fragmento. Manter opacidade integral e geometria estável com movimento reduzido, observador indisponível ou JavaScript desativado. |
| RNF-01 | Reutilizar o controlador vigente, sem novo observador ou dependência. Manter a mesma declaração no SSR e no React, as demais entradas e as regras de acessibilidade, catálogo, carregamento e publicação. Entrega local na `develop`. |

## Critérios de aceite

| ID | Verificação |
| --- | --- |
| CA-01 | Em 390 × 844 e 1440 × 900, Playwright confirma opacidade 1 na preparação abaixo da dobra, durante a entrada e após a conclusão para as imagens apontadas. Confirmar a mudança de escala e o repouso sem transformações. |
| CA-02 | Conferir a chegada direta à seção, o foco e a abertura da foto ampliada. Preservar os destinos de Apoiadores. Com movimento reduzido ou JavaScript desativado, conferir a imagem estável, sem atraso; validar o fallback do observador. |
| CA-03 | Confirmar a ausência de efeitos novos nas rotas `/galeria` e `/apoiadores`. Executar build, verificação de código e regressão Playwright direcionada, sem overflow na Home. |
| CA-04 | Reexecutar `npx impeccable detect http://localhost:5219/` somente na Home. Registrar a contagem de rastro para `buried-raster` de seis para zero, inclusive nos dois viewports de referência. |

## Riscos e dependências

- A escala é somente visual. Verificar que o recorte e a posição final correspondam ao estado anterior e que a ampliação temporária preserve os espaçamentos das marcas.
- Header, Footer e outras seções mantêm as regras atuais. Validar o candidato servido na porta registrada 5219 para evitar medir um build anterior.

## Handoff do G3

Elessandro / EPMDEVTECH respondeu “aprovo” ao pedido de aceite do G3 em 17/12/2026. A [TASK-060](../tasks/TASK-060-visibilidade-imagens-home.md) segue para implementação e QA.

O candidato local passou no G4 e Elessandro / EPMDEVTECH aprovou o G5 em 17/12/2026. [REV-056](../reviews/REV-056-visibilidade-imagens-home.md#aceite-g5)
