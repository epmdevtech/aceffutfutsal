# Evidências — Linha do tempo de Notícias

O comparativo parte da grade editorial verificada na REV-050. Na versão anterior, os resultados ocupavam uma única grade. O candidato preserva os controles e os cards e organiza o conteúdo em períodos. O catálogo público tem uma matéria. O build de prévia acrescenta duas notas elegíveis em “Em revisão editorial”. [REV-050](../../../reviews/REV-050-grade-editorial-noticias.md) · [REV-051](../../../reviews/REV-051-linha-do-tempo-noticias.md)

## Capturas

| Viewport | Grade anterior | Linha do tempo pública | Linha do tempo de prévia |
| --- | --- | --- | --- |
| 320 × 568 | [Antes](../news-editorial/after/public/320x568.png) | [Depois](after/public/320x568.png) | |
| 390 × 844 | [Antes](../news-editorial/after/public/390x844.png) | [Depois](after/public/390x844.png) | [Prévia](after/prototype/390x844.png) |
| 768 × 1024 | [Antes](../news-editorial/after/public/768x1024.png) | [Depois](after/public/768x1024.png) | [Prévia](after/prototype/768x1024.png) |
| 1024 × 768 | [Antes](../news-editorial/after/public/1024x768.png) | [Depois](after/public/1024x768.png) | |
| 1440 × 900 | [Antes](../news-editorial/after/public/1440x900.png) | [Depois](after/public/1440x900.png) | [Prévia](after/prototype/1440x900.png) |
| 1920 × 1080 | [Antes](../news-editorial/after/public/1920x1080.png) | [Depois](after/public/1920x1080.png) | |

[Página pública completa no desktop](after/public/1440x900-pagina.png) · [Prévia completa no desktop](after/prototype/1440x900-pagina.png) · [Medições da versão pública](after/public/metrics.json) · [Medições da prévia](after/prototype/metrics.json)

## QA e Impeccable

| Verificação | Resultado |
| --- | --- |
| Vitest | 69 testes passaram em 10 arquivos, incluindo o agrupamento isolado de vários anos. |
| Playwright público | 28 testes funcionais e 8 de navegação e movimento passaram. Houve 10 exclusões condicionais por projeto ou modo. |
| Playwright de prévia | 28 testes funcionais e 7 de navegação e movimento passaram. Houve 11 exclusões condicionais por projeto ou modo. |
| Acessibilidade | Zoom do navegador a 200%, largura CSS de 320 px, zero overflow, foco visível e navegação pela tecla Enter. Contraste medido de 12:1 em título e categoria e 6:1 na descrição e nos metadados. [Medições](after/accessibility-zoom.json) |
| SEO e navegação | Canonical da listagem, Open Graph, hierarquia, presença no sitemap público, destinos de matérias e indexação por modo foram verificados. Os períodos, cards e links aparecem no HTML inicial. |
| Impeccable 4.13.16 | Cada viewport repetiu quatro avisos anteriores. Um no texto pequeno do Header e três no uso de cinza no Footer. [Antes mobile](../news-editorial/after/impeccable-mobile.json) · [Depois mobile](after/impeccable-mobile.json) · [Antes desktop](../news-editorial/after/impeccable-desktop.json) · [Depois desktop](after/impeccable-desktop.json) |
| Build e análise estática | Builds público e de prévia, lint, TypeScript, auditoria de design e checagem do diff passaram. |

## Medição de rede

Chromium a 1440 × 900, com uma página nova por cenário, carregamento inicial e espera pelas fontes. Os tamanhos são bytes gzip dos arquivos locais efetivamente solicitados. [Grade anterior](after/network-baseline.json) · [Linha do tempo](after/network-candidate.json)

| Cenário | Requisições antes → depois | JavaScript gzip antes → depois |
| --- | ---: | ---: |
| Home | 18 → 18 | 130.125 → 131.096 bytes |
| Notícias com movimento reduzido | 7 → 7 | 130.125 → 131.096 bytes |
| Notícias com movimento habilitado | 7 → 8 | 130.125 → 137.621 bytes |

O acréscimo de 971 bytes está no bundle comum. O módulo opcional soma 6.525 bytes gzip e só foi solicitado na listagem com movimento habilitado. A medição desta etapa cobre requisições e peso do JavaScript. A comparação de LCP da grade anterior consta na [REV-050](../../../reviews/REV-050-grade-editorial-noticias.md).
