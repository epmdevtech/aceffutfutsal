# SPEC-052 — Redesign de Sobre a Aceffut

```yaml
id: SPEC-052
title: Redesign de Sobre a Aceffut
status: verified
owner: EPMDEVTECH
approvers: [Elessandro / EPMDEVTECH]
created: 2026-12-17
updated: 2026-12-17
approved_at: 2026-12-17
discovery: DISC-047
design: DESIGN-048
adrs: [ADR-0002, ADR-0004]
```

## Contexto e escopo

Reorganizar a introdução e os idealizadores, a cronologia e os pilares de `/sobre` conforme os três PNGs aprovados no [DESIGN-048](DESIGN-048-redesign-sobre.md). Aproximar cada foto do conteúdo que ela ilustra e apresentar os três marcos em sequência visual clara. Preservar conteúdo, elegibilidade, indicadores, navegação, cabeçalho, rodapé, metadados, demais rotas e acervo original. Entrega local, sem commit, push, merge ou deploy. [Discovery](DISC-047-redesign-sobre.md)

Esta é a especificação vigente do redesign quando aprovada. As SPECs [010](SPEC-010-sobre-aceff.md), [020](SPEC-020-historia-institucional.md) e [021](SPEC-021-pilares-institucionais.md) documentam as entregas anteriores. A SPEC-052 substitui suas prescrições de apresentação no recorte e preserva os contratos de conteúdo e publicação, com as alterações de texto explicitadas abaixo.

## Requisitos funcionais

| ID | Requisito |
| --- | --- |
| RF-01 | Compor o H1 “Sobre a Aceffut”, a introdução existente, o divisor dourado, o H2 “Idealizadores” e “Ironei e Joel seguem à frente da associação.” ao lado da foto no desktop e acima dela no celular e tablet. Remover a duplicação dos nomes e do rótulo de idealizador. Usar a foto institucional com `PhotoFrame`, raio de 8 px, fundo bordô deslocado e filete dourado de 1–2 px. Reservar o recuo da moldura no container. Manter rostos e troféu visíveis e a proporção do raster. |
| RF-02 | Renderizar `#historia` como faixa bordô de largura integral. A partir de 1024 px, exibir três colunas equivalentes, linha dourada contínua, marcadores e datas acima da linha, com links alinhados na base. Abaixo desse limite, empilhar os marcos com linha e marcadores à esquerda. Aplicar traços discretos de quadra e reaproveitar Line Reveal e stagger de execução única. Manter sem alteração datas, ordem, títulos, descrições, leis, rótulos, destinos e elegibilidade do catálogo. |
| RF-03 | Preservar `#pilares` e os três títulos e descrições atuais. Abrir Formação integral por padrão. Manter exatamente um painel ativo, com indicador +/− e ativação por teclado, clique e toque. Sincronizar a descrição com as fotos de treino, família e competição e as legendas mapeadas no design. A partir de 1024 px, usar o grid de cerca de 45%/55% com a foto à direita. Nos demais tamanhos, exibir a foto dentro do painel ativo, após a descrição. |
| RF-04 | Usar expansão de 280 ms e crossfade fotográfico de 350 ms, com caixa e espaço de legenda reservados. Movimento reduzido desativa as animações. Manter todos os textos e imagens correspondentes acessíveis no HTML estático sem JavaScript. |

## Requisitos não funcionais

| ID | Requisito |
| --- | --- |
| RNF-01 | Manter React, Vite, pré-renderização e TypeScript da [ADR-0002](../adr/0002-stack-frontend-ssg.md). Escopar os estilos à rota e reutilizar os tokens, `PhotoFrame`, variantes responsivas, dimensões intrínsecas e o controlador de movimento da [ADR-0004](../adr/0004-sistema-de-movimento.md). Preservar a [SPEC-051](SPEC-051-sistema-fotografico.md). |
| RNF-02 | Atender WCAG 2.2 AA no recorte. Preservar H1/H2/H3, estado expandido anunciado, associação entre controle e painel, ordem lógica, foco visível, alvo de 44 px, contraste, reflow e texto alternativo. Os elementos decorativos ficam fora da árvore de acessibilidade. |
| RNF-03 | Entregar com os manifestos de dependências existentes. Preservar originais, SEO, URLs, IDs de navegação e comportamento público e de prévia. |

## Critérios de aceite e verificação

| ID | Evidência exigida |
| --- | --- |
| CA-01 | Comparar com os três PNGs e registrar capturas de `/sobre` a 390×844, 768×1024 e 1440×900. Verificar a composição, a moldura, o raio e o enquadramento dos idealizadores. |
| CA-02 | Playwright confirma os três registros em ordem, links exatamente iguais aos do catálogo, trilho horizontal com alinhamento visual no desktop e trilho vertical em telas menores. Conferir a visibilidade com preferência de movimento reduzido e com JavaScript desabilitado. |
| CA-03 | Playwright confirma o estado inicial, as três trocas por controles acessíveis, a relação entre título, painel, fonte da foto e legenda, e a posição da foto em desktop e mobile. Conferir foco, ausência de mudança de altura da caixa durante o crossfade e acesso aos três conteúdos sem JavaScript. |
| CA-04 | Conferir overflow a 320 px e nas três resoluções das capturas, foco e teclado, contraste e movimento reduzido. Validar `/sobre#pilares`, indicadores quando elegíveis e metadados da rota. |
| CA-05 | Build e typecheck verdes; executar os testes Playwright diretamente afetados. Usar Impeccable somente em `/sobre`, se disponível, depois de conferir o serviço na porta registrada 5219. Consolidar resultados, achados, capturas e limitações em um review para G5. |

## Riscos e dependências

- A foto original dos idealizadores é mais vertical que a caixa da referência. Conferir a área de interesse nas três resoluções e ajustar o enquadramento dentro do design aprovado.
- A troca de fotos pode alterar a altura da seção ou deslocar o foco no celular. Usar caixa estável, tratar trocas rápidas e validar o painel ativo sob o viewport.
- A apresentação depende dos catálogos de marcos e fotos, dos recortes reutilizados e das regras de Scroll Reveal. Manter a elegibilidade e os fallbacks já existentes.

## Submissão ao G3

Elessandro / EPMDEVTECH respondeu “aprovo” em 17/12/2026 ao pedido de aceite da SPEC-052. [TASK-057](../tasks/TASK-057-redesign-sobre.md)

## Verificação do candidato

O candidato local passou pelo G4 e recebeu o aceite humano do G5 em 17/12/2026. [REV-053](../reviews/REV-053-redesign-sobre.md#aceite-g5)
