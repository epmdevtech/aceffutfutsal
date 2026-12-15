# SPEC-044 — Redesign geométrico da Hero da Aceffut

```yaml
id: SPEC-044
title: Redesign geométrico da Hero da Aceffut
status: verified
owner: EPMDEVTECH
approvers: [Elessandro / EPMDEVTECH]
approved_at: 2026-12-13
created: 2026-12-13
updated: 2026-12-15
discovery: DISC-040
design: DESIGN-040
adrs: [ADR-0002]
supersedes: null
tasks: [TASK-048]
```

## Objetivo e recorte

Reproduzir na abertura da Home a direção Sports Tactical Geometry da referência enviada, com contorno conectado, painel angular, geometria discreta de quadra e a fotografia original. O escopo abrange o componente e o CSS da Hero, seus ensaios, evidências e a documentação afetada. A faixa de indicadores, o cabeçalho, o conteúdo editorial, as páginas internas e a infraestrutura seguem o comportamento existente.

O candidato deve reproduzir o [estudo G2 aprovado](../docs/audits/hero-tactical-geometry/design-review/README.md). A ordem de leitura é identificação, H1, descrição, CTA e foto. A partir de 1024 px, painel e foto ocupam colunas sobrepostas em parte. Abaixo desse ponto, o painel vem primeiro e o contorno usa a variante compacta. O quadro de 1860 px é a referência de fidelidade desktop para o painel, o início da diagonal, o retorno inferior e a altura do CTA.

## Arquivos previstos

| Arquivo | Responsabilidade |
| --- | --- |
| [HeroSection.tsx](../src/features/home/HeroSection.tsx) | Organizar a ordem semântica, manter a faixa e o link e incluir a geometria SVG estática. Ajustar `sizes` ao slot real com as variantes existentes. |
| [hero.css](../src/features/home/hero.css) | Definir o Grid, os recortes, as camadas, a adaptação por largura e as regras locais de composição. Conservar o foco em área segura e isolar as dimensões intrínsecas da foto da linha do Grid no desktop. |
| [design.spec.ts](../tests/e2e/design.spec.ts) e [photo-framing.spec.ts](../tests/e2e/photo-framing.spec.ts) | Atualizar asserções de slot e estilo, cobrir ordem e interação e projetar as áreas críticas do original contra a máscara e a sobreposição. |
| [Evidências da Hero](../docs/audits/hero-tactical-geometry/README.md) e [Design System](../docs/DESIGN_SYSTEM.md) | Registrar a geometria exclusiva da Hero, capturas comparáveis e resultados do candidato executado. |

## Requisitos

| ID | Requisito |
| --- | --- |
| RF-01 | Preservar a identificação, o H1, a descrição, o CTA para `/matriculas` e a faixa atual. Manter os quatro estados do CTA aprovados na SPEC-043. |
| RF-02 | Usar fundo vinho, painel bordô, chanfros alinhados e contorno dourado contínuo entre painel e foto. Aplicar círculo parcial, arco, setas tracejadas, diagonais e X nas áreas livres conforme o design. Usar variantes compactas conforme a largura. |
| RF-03 | Manter a foto autorizada, suas variantes, alt, proporção original e elementos identificáveis. Reservar espaço e manter carregamento com prioridade. Preservar o acesso a Matrículas se o arquivo falhar. |
| RNF-01 | Atender WCAG 2.2 AA aplicável, um H1, navegação por teclado, foco visível, ordem de leitura, ampliação, reflow e SVG decorativo ausente da árvore acessível. |
| RNF-02 | Usar React/TypeScript existente, CSS nativo, Grid e SVG inline estático. Reusar tokens e limitar estilos à Hero. Preservar as dependências e o fluxo de build. Excluir gradientes decorativos, listeners e estado para formas, Canvas, raster de linhas e requisições externas adicionais. Medir a diferença de tamanho do bundle mesmo que ela venha do markup estático. |
| RNF-03 | Medir LCP, CLS, requisições, tamanho de JavaScript e recursos entregues. Usar perfis iguais antes/depois e registrar Lighthouse Performance e Accessibility. Referências de LCP ≤ 2,5 s e CLS ≤ 0,1. Registrar INP apenas se houver dado representativo de usuários. |

## Critérios de aceite

| ID | Aceite e verificação |
| --- | --- |
| CA-01 | A abertura reproduz a composição aprovada em G2. Comparar o palco a 1860 px com a captura do design e verificar a primeira dobra e a transição para a faixa nas nove resoluções do baseline. Conferir continuidade do contorno, chanfros alinhados, áreas decorativas e enquadramento em cada variante. |
| CA-02 | As três variantes da foto seguem idênticas ao baseline. Conferir o HTML, `srcSet`, `sizes`, dimensões, alt e prioridade. Projetar as regiões críticas do original sobre o recorte e confirmar visualmente rostos, marcas e troféus. Simular falha da foto. |
| CA-03 | Um H1, texto e destino preservados. CTA completo antes da dobra nos perfis normais de referência, incluindo y≤1000 a 768 × 1024. Validar Tab, Enter, toque, cores em repouso/hover/pressionado e foco de 3 px com afastamento de 3 px. |
| CA-04 | Zero overflow a 320, 390, 430, 768, 1024, 1366, 1440, 1920 e 2560 px. Verificar ampliação a 200%, redimensionamento progressivo, reflow, leitor de tela, axe e contraste. Ausência de interceptação de clique ou seleção pela decoração. |
| CA-05 | Comparar cinco navegações diretas por perfil com o baseline e avaliar LCP, CLS, recurso LCP, bytes transferidos, JavaScript e requisições. Repetir Lighthouse com os mesmos perfis. O resultado direto e a simulação são reportados separadamente. Investigar regressões observadas e registrar INP de campo como não medido se não houver amostra representativa. |
| CA-06 | Executar `pnpm lint`, `pnpm format:check`, `pnpm typecheck`, `pnpm build`, `pnpm audit:design`, `pnpm test` e `pnpm test:e2e`. Verificar o HTML pré-renderizado, a hidratação, o console e o carregamento de imagens. Comparar as demais seções da Home e rotas públicas nas mesmas condições, preservando suas referências. |

## Dependências e riscos

- G1, G2 e G3 aprovados em 13/12/2026. A implementação e a verificação estão na [TASK-048](../tasks/TASK-048-hero-geometria-tatica.md).
- O PNG do briefing é a referência de composição. A imagem publicada continua sendo a fotografia autorizada no catálogo.
- Linhas e recortes podem afetar a imagem e a leitura. Ajustar a geometria no periférico, testar as áreas críticas e isolar a camada interativa.
- O `sizes` novo pode alterar a variante solicitada. Verificar seleção real e usar a menor variante adequada para cada slot e DPR.
- O limite de LCP de referência deve ser avaliado com os dois métodos, incluindo a diferença já observada entre a simulação de Lighthouse e a navegação direta.

## Aprovação G3

| Campo | Registro |
| --- | --- |
| Aprovador | Elessandro / EPMDEVTECH |
| Estado | Aprovada em 13/12/2026 |
| Entrega de referência | [DISC-040 aprovado](DISC-040-hero-geometria-tatica.md) e [DESIGN-040 aprovado](DESIGN-040-hero-geometria-tatica.md) |

## Verificação e aceite G5

Elessandro / EPMDEVTECH aprovou em 15/12/2026 o design e a qualidade da Hero no candidato integrado `ce799c5`, com parecer independente favorável. [REV-045](../reviews/REV-045-hero-geometria-tatica.md#aceite-g5)

## Handoff — 2026-12-13 — SPEC-044

```yaml
task: null
spec: SPEC-044
from: Especificação
to: Elessandro / EPMDEVTECH
state: parcial
```

- **Feito.** G2 e G3 aprovados. Implementação, fotografia, acessibilidade, desempenho e regressão verificados na TASK-048.
- **Pendente.** Review de design e código e aceite humano do G5.
- **Contexto.** O candidato começa no código de `develop` com baseline `cc59c03`. O contorno e as variantes estão na [prévia local aprovada](http://127.0.0.5:5219/__g2/). Os arquivos do estudo estão guardados localmente em `.sdd/evidencias/hero-geometria-tatica-g2/`. A [documentação do baseline](../docs/audits/hero-tactical-geometry/README.md) registra medições e comandos.
- **Próximo passo.** Avaliar o candidato e o parecer técnico na [REV-045](../reviews/REV-045-hero-geometria-tatica.md). A alteração local do checklist da SPEC-043 continua vinculada àquela entrega.
- **Arquivos tocados.** DISC-040, DESIGN-040, SPEC-044 e PROJECT.md.
