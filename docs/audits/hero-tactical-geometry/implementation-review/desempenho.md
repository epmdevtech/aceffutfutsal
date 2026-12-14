# Desempenho da Hero com geometria tática

Comparação entre o build público de `cc59c03` e o candidato final da SPEC-044. Os dois foram servidos localmente na porta 5219 com o mesmo Chromium 159.0.8154.6. [Método do baseline](../README.md#desempenho-laboratorial)

## Navegações diretas

Cinco pares por perfil, com ordem alternada, cache frio e bloqueio de requisições externas. Móvel em 412 × 823, DPR 1,75, CPU 4× mais lenta, latência 150 ms, download de 200.000 B/s e upload de 93.750 B/s. Desktop em 1440 × 900, DPR 1 e rede local. A tabela usa as medianas de LCP e CLS e o volume de recursos da janela de medição.

| Perfil | LCP antes → depois | CLS antes → depois | Requisições antes → depois | Transferência antes → depois | JavaScript antes → depois |
| --- | --- | --- | --- | --- | --- |
| Móvel | 1,696 → 1,708 s | 0,00259 → 0,00233 | 8 → 8 | 507.586 → 509.924 B | 126.390 → 127.212 B |
| Desktop | 0,352 → 0,360 s | 0,00115 → 0,01155 | 18 → 18 | 663.608 → 793.392 B | 126.390 → 127.212 B |

O LCP direto do candidato fica abaixo de 2,5 s nos dois perfis, e o CLS fica abaixo de 0,1. A primeira rodada móvel registrou 2,100 s e nove requisições porque o navegador buscou as variantes de 640 e 800 px durante o preload e a seleção da foto. Com `100vw` como indicação conservadora para o slot móvel, a abertura voltou a solicitar só a variante de 800 px. Um teste Playwright cobre esse perfil. [Medições iniciais](performance-before-preload-fix.json) · [Medições finais](performance-pairs.json)

O quadro desktop passou de 720 px para 840 px de largura a 1440 px e o navegador passou da derivada de 800 px para a de 1170 px. Isso explica 127.446 B dos 129.784 B adicionais nesse perfil. O bundle público mediu 14,64 kB de CSS e 126,91 kB de JavaScript comprimidos com gzip, ante 13,81 e 126,09 kB no baseline. O SVG adiciona markup estático ao componente compartilhado pelo HTML pré-renderizado e pelo React. O desenho funciona sem eventos, estado ou dependências adicionais.

## Lighthouse 13.5.0

Uma amostra de baseline e uma de candidato por perfil, com throttling simulado. O perfil móvel registrou o aviso de calibração de CPU nos dois builds.

| Perfil | Performance antes → depois | Acessibilidade antes → depois | LCP simulado antes → depois | CLS antes → depois |
| --- | --- | --- | --- | --- |
| Móvel | 87 → 87 | 100 → 100 | 3,656 → 3,531 s | 0,00283 → 0,00254 |
| Desktop | 100 → 100 | 100 → 100 | 0,683 → 0,708 s | 0,00124 → 0,01434 |

O LCP móvel simulado melhorou e segue acima da referência de 2,5 s. A medição direta móvel ficou em 1,708 s. O INP de campo segue sem medição.

[Lighthouse móvel do baseline](lighthouse-mobile-baseline.json) · [Lighthouse móvel do candidato](lighthouse-mobile-candidate.json) · [Lighthouse desktop do baseline](lighthouse-desktop-baseline.json) · [Lighthouse desktop do candidato](lighthouse-desktop-candidate.json)
