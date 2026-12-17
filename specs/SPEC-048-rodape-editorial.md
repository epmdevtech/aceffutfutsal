# SPEC-048 — Rodapé global editorial com geometria tática

```yaml
id: SPEC-048
title: Rodapé global editorial com geometria tática
status: verified
owner: EPMDEVTECH
approvers: [Elessandro / EPMDEVTECH]
approved_at: 2026-12-16
created: 2026-12-16
updated: 2026-12-17
discovery: DISC-043
design: DESIGN-044
adrs: [ADR-0002, ADR-0004]
tasks: [TASK-052]
```

## Contexto e objetivo

O rodapé anterior reúne navegação e contato em quatro grupos de peso semelhante. O redesign aprovado no G2 dá hierarquia à marca, aproxima matrículas do contato e integra o botão de retorno ao topo à faixa de créditos. [Diagnóstico](DISC-043-rodape-editorial.md) · [Design aprovado](DESIGN-044-rodape-editorial.md#aprovação-g2)

## Escopo e não-objetivos

Evoluir o rodapé global e integrar o controle existente de retorno ao topo. Reutilizar React/Vite, HTML estático, CSS, tokens e SVG inline. Fotografias, conteúdo das rotas, arquitetura de renderização, dependências, CTA global pré-rodapé e publicação ficam fora do recorte.

## Requisitos funcionais

| ID | Requisito |
| --- | --- |
| RF-01 | Organizar identidade, navegação e contato conforme o DESIGN-044. Incluir o rodapé nas rotas públicas, na 404 e nas rotas de prévia. |
| RF-02 | Preservar destinos, indicação de rota ativa, endereço, Instagram, orientação sobre vagas, copyright dinâmico e crédito. Vincular matrículas à rota existente. |
| RF-03 | Reutilizar o botão de retorno ao topo e manter o cabeçalho em seu estado inicial quando a rolagem chegar ao topo. |
| RF-04 | Na opção com movimento, estender o controlador existente apenas aos grupos e ao divisor elegíveis do rodapé fora da primeira dobra. Usar entrada discreta da identidade, opacidade na navegação e no contato e o efeito de linha existente para o divisor onde aplicável. Os traços de quadra permanecem estáticos. A entrada ocorre uma vez por instância, com conclusão imediata por foco, destino direto, preferência de movimento reduzido ou falha da API. O rodapé da 404 permanece imediato. |

## Requisitos não funcionais

| ID | Requisito |
| --- | --- |
| RNF-01 | WCAG 2.2 AA conforme o DESIGN-044, incluindo foco visível, teclado, contraste, zoom de 200%, reflow a 320 px e conteúdo acessível sem JavaScript. |
| RNF-02 | Sem requisições para decoração nem dependências novas. Na opção com movimento, usar o controlador existente. Verificar LCP e CLS em execuções pareadas da base e do candidato com o mesmo perfil. |
| RNF-03 | Usar os catálogos de navegação e localização, os tokens e o layout compartilhado. Manter o botão com alvo mínimo de 44 × 44 px. |

## Critérios de aceite

1. O rodapé semântico aparece nas oito URLs públicas, no erro 404 e nas rotas elegíveis em prévia. Mantém links e destinos originais, inclusive Pilares e Transparência quando disponível. Indica a rota ativa visual e semanticamente.
2. Identidade, navegação e contato formam três colunas no desktop, duas no tablet e uma no mobile. O rodapé exibe o mesmo escudo circular da navbar. Preserva endereço oficial, Instagram, orientações de horários e vagas, ano dinâmico e assinatura EPM DevTech. Oferece link contextual de matrículas.
3. Divisor angular e traços estáticos de quadra usam tokens de marca, são inertes e não prejudicam o contraste. SVGs decorativos não geram requisições.
4. O controle de retorno ao topo é único, mede ao menos 44 px e fica livre de sobreposição com texto ou links. O Header recupera seu estado de topo. Conteúdo já revelado permanece resolvido.
5. Links são utilizáveis por teclado, em zoom de 200%, com reduced motion e no HTML sem JavaScript. Validar foco, contraste e ausência de overflow em 320, 390, 768, 1366, 1440, 1920 e 2560 px.
6. Lint, tipos, testes unitários, build e Playwright passam conforme o perfil. Comparar capturas equivalentes antes e depois e medir desempenho local sob as mesmas condições, sem atribuir causalidade a uma amostra única.
7. Na opção com movimento, verificar a entrada única dos grupos e do divisor por rolagem, a ausência de animação na 404 e a apresentação imediata com foco, âncora, movimento reduzido ou falha da API. Confirmar que cabeçalho, navegação e animações existentes continuam funcionais. Na opção sem movimento, verificar que o rodapé é entregue visível e permanece fora do controlador.

## Riscos e dependências

- A chamada de matrículas aparece em mais de um landmark. Os testes devem verificar cada link no respectivo landmark.
- O botão fixo pode cruzar conteúdo durante a rolagem. Verificar posição, foco, zoom e operação por teclado em larguras representativas.
- A medição preliminar de LCP tem uma amostra por tamanho. Repetir as medições com a mesma configuração antes de concluir sobre regressões.
- A finalização depende do aceite G3 e do ambiente de prévia na porta registrada 5219. Registrar a opção de movimento na aprovação.

## Decisão de escopo para G3

**Opção recomendada — Reveal seletivo.** O briefing pede movimento por grupo e reaproveitamento do controlador. Após aprovação desta opção, o RF-04 passa a reger o rodapé nas rotas elegíveis, substituindo apenas a exigência de rodapé imediato do RF-08 da [SPEC-046](SPEC-046-expansao-scroll-reveal.md) e adicionando uma exceção para esses alvos à restrição a `#main-content` do RF-09 da [SPEC-047](SPEC-047-cabecalho-adaptativo.md). Cabeçalho e 404 continuam imediatos. O histórico das duas SPECs é preservado.

**Opção alternativa — Rodapé imediato.** Aplicar o redesign com os grupos e o divisor visíveis desde a carga, conforme as SPECs vigentes. O RF-04 fica fora do escopo aprovado.

**G3 aprovado em 2026-12-16.** Elessandro / EPMDEVTECH escolheu a opção recomendada de reveal seletivo para o rodapé.

**G5 aprovado em 2026-12-17.** Elessandro / EPMDEVTECH aprovou o rodapé editorial após a revisão de código do commit `0d178da` e o reteste integrado em `bbbc923`. [REV-049](../reviews/REV-049-rodape-editorial.md#aceite-g5)
