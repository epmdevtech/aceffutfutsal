# Baseline da Hero da Aceffut

Baseline registrado em 13/12/2026 na branch `develop`, commit `cc59c03`. As capturas usam o build público local em `127.0.0.3:5219`, Chromium 159.0.8154.6 e Playwright 1.65.1. A primeira dobra inclui o cabeçalho. A captura da Hero inclui o palco e a faixa de indicadores. [DISC-040](../../../specs/DISC-040-hero-geometria-tatica.md)

| Viewport | Primeira dobra | Hero completa | Base do CTA |
| --- | --- | --- | ---: |
| 320 × 568 | [Dobra](baseline/320x568-dobra.png) | [Hero](baseline/320x568-hero.png) | 693,53 px |
| 390 × 844 | [Dobra](baseline/390x844-dobra.png) | [Hero](baseline/390x844-hero.png) | 710,31 px |
| 430 × 932 | [Dobra](baseline/430x932-dobra.png) | [Hero](baseline/430x932-hero.png) | 752,09 px |
| 768 × 1024 | [Dobra](baseline/768x1024-dobra.png) | [Hero](baseline/768x1024-hero.png) | 957,73 px |
| 1024 × 768 | [Dobra](baseline/1024x768-dobra.png) | [Hero](baseline/1024x768-hero.png) | 1194,53 px |
| 1366 × 768 | [Dobra](baseline/1366x768-dobra.png) | [Hero](baseline/1366x768-hero.png) | 676,00 px |
| 1440 × 900 | [Dobra](baseline/1440x900-dobra.png) | [Hero](baseline/1440x900-hero.png) | 676,38 px |
| 1920 × 1080 | [Dobra](baseline/1920x1080-dobra.png) | [Hero](baseline/1920x1080-hero.png) | 677,50 px |
| 2560 × 1080 | [Dobra](baseline/2560x1080-dobra.png) | [Hero](baseline/2560x1080-hero.png) | 890,83 px |

A medida do CTA usa a origem vertical do viewport. Nas nove larguras, a página manteve um único H1, o link para `/matriculas` e zero overflow horizontal. [Geometria medida](baseline/geometria.json)

## Desempenho laboratorial

Cinco navegações em cada perfil com cache desabilitado e pedidos externos interceptados. O móvel teve viewport de 412 × 823, DPR 1,75, CPU 4× mais lenta, 150 ms de latência, download a 200.000 B/s e upload a 93.750 B/s. O desktop teve viewport de 1440 × 900 e DPR 1, sem limitação adicional. Os totais de transferência incluem os recursos locais registrados até 650 ms após a decodificação da imagem e a disponibilidade das fontes.

| Perfil | LCP mediano | CLS mediano | Requisições locais | Transferência total | JavaScript transferido |
| --- | ---: | ---: | ---: | ---: | ---: |
| Móvel | 1,700 s | 0,00259 | 8 | 507.586 B | 126.390 B |
| Desktop | 0,496 s | 0,00115 | 18 | 663.608 B | 126.390 B |

Os dois perfis solicitaram `hero-champion-800.webp`. [Medições diretas](baseline/desempenho.json)

| Lighthouse 13.5.0 | Performance | Acessibilidade | LCP simulado | CLS |
| --- | ---: | ---: | ---: | ---: |
| [Móvel](baseline/lighthouse-mobile-1.json) | 79 | 100 | 3,785 s | 0,00283 |
| [Desktop](baseline/lighthouse-desktop-1.json) | 100 | 100 | 0,710 s | 0,00124 |

O Lighthouse simulou throttling, com uma amostra por perfil. O relatório móvel registrou aviso de calibração da CPU. Seu LCP simulado ficou acima da referência de 2,5 s, enquanto as cinco navegações diretas móveis ficaram abaixo. INP de campo segue sem medição.

## Reprodução

Com o build público servido na porta registrada, use o script Playwright em um diretório de saída separado para cada versão. Ele registra capturas e medidas em JSON. Para o Lighthouse, use o mesmo Chromium, perfis móvel padrão e desktop e as categorias Performance e Accessibility, com throttling simulado e requisições externas bloqueadas.

```bash
ACEFF_HERO_URL=http://127.0.0.3:5219 node docs/audits/hero-tactical-geometry/capture.cjs /tmp/aceff-hero-baseline
```
