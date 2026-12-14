# Candidato da Hero com geometria tática

Build público real da SPEC-044, comparado ao baseline `cc59c03` e à prévia G2 aprovada. [Abrir a Home implementada](http://127.0.0.6:5219/) · [Referência e prévia G2](http://127.0.0.5:5219/__g2/)

A [prévia padrão em localhost:5219](http://localhost:5219/) serve o build prototype da SPEC-044, montado em modo somente leitura. O Chromium confirmou o novo contorno e o CTA no desktop e no mobile, com a rota Equipe disponível na prévia. O container da SPEC-043 foi preservado como `aceffutfutsal-acervo-previa-antes-spec-044`. [Verificação do container](container-local.json)

| Viewport | Antes | Candidato | Base do CTA no candidato |
| --- | --- | --- | ---: |
| 320 × 568 | [Captura](../baseline/320x568-dobra.png) | [Captura](320x568-dobra.png) | 430,89 px |
| 390 × 844 | [Captura](../baseline/390x844-dobra.png) | [Captura](390x844-dobra.png) | 405,31 px |
| 430 × 932 | [Captura](../baseline/430x932-dobra.png) | [Captura](430x932-dobra.png) | 417,64 px |
| 768 × 1024 | [Captura](../baseline/768x1024-dobra.png) | [Captura](768x1024-dobra.png) | 470,30 px |
| 1024 × 768 | [Captura](../baseline/1024x768-dobra.png) | [Captura](1024x768-dobra.png) | 535,81 px |
| 1366 × 768 | [Captura](../baseline/1366x768-dobra.png) | [Captura](1366x768-dobra.png) | 623,31 px |
| 1440 × 900 | [Captura](../baseline/1440x900-dobra.png) | [Captura](1440x900-dobra.png) | 646,80 px |
| 1860 × 960 | [Palco aprovado no G2](../design-review/1860-palco.png) | [Palco implementado](1860-palco.png) · [Dobra](1860x960-dobra.png) | 800,59 px |
| 1920 × 1080 | [Captura](../baseline/1920x1080-dobra.png) | [Captura](1920x1080-dobra.png) | 823,39 px |
| 2560 × 1080 | [Captura](../baseline/2560x1080-dobra.png) | [Captura](2560x1080-dobra.png) | 823,39 px |

O palco de 1860 px e seis das dez primeiras dobras coincidiram pixel a pixel com o G2. Nas outras quatro dobras, as diferenças ficaram nas bordas angulares da foto e variaram entre 40 e 116 pixels. As regiões de rostos e taça passaram na inspeção e na projeção sobre a máscara, sem texto sobreposto. As coordenadas do CTA incluem o cabeçalho. [Geometria](geometria.json) · [Comparação de pixels](comparison.json)

As sete páginas internas foram idênticas pixel a pixel em 390 e 1440 px. A parte da Home após a Hero também coincidiu nas duas larguras quando a captura igualou temporariamente a altura da seção para compensar o deslocamento vertical. Imagens, fontes, favicons, sitemap e `robots.txt` do pacote público mantiveram o mesmo SHA-256 por arquivo. [Comparação de superfícies](comparison.json) · [Alinhamento da Home](home-aligned.json)

## Acessibilidade e interação

O Orca anunciou identificação, H1, descrição, CTA e o texto alternativo da foto no build real. O CTA recebeu foco branco de 3 px com afastamento de 3 px, abriu Matrículas por Enter e continuou operável por toque quando a imagem falhou. O Chromium confirmou zoom nativo de 200% sem overflow horizontal e o alvo de ponteiro em 19 larguras. O axe encontrou zero violações na Hero a 390 e 1860 px. A regra de contraste ficou inconclusiva na camada CSS de fundo e a inspeção apurou contraste de 11,07:1 para branco, 9,67:1 para creme e 5,22:1 para dourado sobre bordô. O rótulo do CTA apresentou 7,51:1 em repouso, 13,90:1 em hover e 6,46:1 pressionado. [Orca](orca.txt) · [Zoom](zoom.json) · [Redimensionamento](breakpoints.json)

## Verificação técnica

Node 22.23.1, pnpm 10.33.0 e Playwright 1.65.1. `pnpm lint`, `pnpm format:check`, `pnpm typecheck`, `pnpm audit:design`, `pnpm build` e `pnpm build:prototype` passaram. `pnpm test` aprovou 63 testes. A suíte completa `pnpm test:e2e` aprovou 361 testes públicos antes do ajuste de preload e pulou 54 pelos filtros. No prototype inicial, os testes direcionados a design, Home, enquadramento e pré-render aprovaram 153 e pularam 17. Após o ajuste, o reteste do build final aprovou 114 testes públicos dirigidos à Hero e 6 no prototype móvel, com 16 e 1 pulados pelos filtros. A asserção de preload passou nos dois modos. [Resultados Playwright](testes.json)

O QA usou a porta registrada 5219, Vite preview e os projetos Playwright existentes. O diff de `src/` e `tests/` sobre `cc59c03` tem SHA-256 `31d8422e3228146667617b040780cf83d8ff6266e79bbc371e35ed2305024a63`.

[Comparativo de LCP, CLS, transferência e Lighthouse](desempenho.md)
