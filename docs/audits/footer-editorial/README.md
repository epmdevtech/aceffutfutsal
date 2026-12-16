# Rodapé editorial da Aceffut

O candidato local reorganiza o rodapé em identidade, navegação, contato e matrículas. Barlow Condensed dá destaque à marca e aos títulos. O divisor dourado e os traços de quadra em SVG retomam a geometria da Hero. A faixa inferior reúne direitos autorais e crédito. A grade reserva a faixa lateral usada pelo botão de retorno ao topo durante a rolagem. [Discovery](../../../specs/DISC-043-rodape-editorial.md) · [Design aprovado](../../../specs/DESIGN-044-rodape-editorial.md)

## Comparativo da Home

| Viewport | Base `f1316fe` | Candidato |
| --- | --- | --- |
| 320 × 568 | [Base](g4/baseline/mobile-320--home--footer.png) | [Candidato](g4/candidate/mobile-320--home--footer.png) |
| 390 × 844 | [Base](g4/baseline/mobile-390--home--footer.png) | [Candidato](g4/candidate/mobile-390--home--footer.png) |
| 768 × 1024 | [Base](g4/baseline/tablet-768--home--footer.png) | [Candidato](g4/candidate/tablet-768--home--footer.png) |
| 1366 × 768 | [Base](g4/baseline/desktop-1366--home--footer.png) | [Candidato](g4/candidate/desktop-1366--home--footer.png) |
| 1440 × 900 | [Base](g4/baseline/desktop-1440--home--footer.png) | [Candidato](g4/candidate/desktop-1440--home--footer.png) |
| 1920 × 1080 | [Base](g4/baseline/fullhd-1920--home--footer.png) | [Candidato](g4/candidate/fullhd-1920--home--footer.png) |
| 2560 × 1080 | [Base](g4/baseline/ultrawide-2560--home--footer.png) | [Candidato](g4/candidate/ultrawide-2560--home--footer.png) |

Capturas realizadas em 16/12/2026, com Chromium local e a prévia Vite na porta 5219 em rede isolada. As capturas isoladas em 320 e 390 px foram refeitas com cabeçalho e atalho de salto ocultos para recortar o rodapé inteiro. As [capturas da viewport](g4/candidate/mobile-390--home--bottom-viewport.png) preservam os controles da página.

## Desempenho local

Três amostras em contexto novo por largura e build, com o mesmo Chromium e a mesma rota. A sonda capturou o LCP após `load`, a disponibilidade das fontes e mais 1,5 s, antes de mover a rolagem. A fotografia da Hero foi o elemento de LCP da base e do candidato em todos os tamanhos. [Base](g4/baseline/metrics.json) · [Candidato](g4/candidate/metrics.json)

| Largura | LCP mediano da base | LCP mediano do candidato |
| --- | ---: | ---: |
| 320 px | 644 ms | 364 ms |
| 390 px | 500 ms | 340 ms |
| 768 px | 316 ms | 312 ms |
| 1366 px | 360 ms | 340 ms |
| 1440 px | 332 ms | 400 ms |
| 1920 px | 492 ms | 412 ms |
| 2560 px | 408 ms | 404 ms |

O CLS máximo ficou em 0,012 nos dois builds. A Home passou de 18 para 19 requisições até o fim da amostra de rolagem, devido à fonte local Barlow Condensed 600 usada nos títulos do rodapé. A decoração em SVG viaja no HTML. As medianas variaram nos dois sentidos e representam o ensaio de laboratório. [Recursos a 390 px na base](g4/baseline/assets-390.json) · [Recursos no candidato](g4/candidate/assets-390.json)

## Acessibilidade e verificação do candidato

A inspeção geométrica percorreu o rodapé em passos de 24 px nas sete larguras. O primeiro ensaio encontrou sobreposição com texto em mobile. A reserva lateral eliminou as colisões com texto visível no reteste. As ocorrências restantes no JSON são do complemento “abre em nova aba”, recortado visualmente por `sr-only`. Em Chromium com zoom de navegador a 200%, a viewport de 640 px correspondeu a 320 px CSS, sem overflow horizontal. O CTA recebeu foco e Enter abriu Matrículas. [Sonda de interação](g4/interaction.json)

O texto dourado de rota ativa e de Matrículas mediu 7,85:1 contra o fundo. O texto secundário mediu 8,64:1. O Playwright verificou o contorno de foco de 2 px. Em 390 px, o Orca 46.1 anunciou o landmark de navegação, os grupos, o CTA e o crédito em sessão X11 isolada. [Cores computadas](g4/candidate/assets-390.json) · [Evidência do Orca](g4/orca.txt)

## Evidências e limites do protótipo anterior

- O artefato local em `dist` inclui o rodapé nas oito páginas do build público e no documento `404.html`. A inspeção foi feita no HTML gerado. A verificação HTTP da 404 continua pendente.
- A sonda da Home registrou zero colisões com os elementos medidos e zero overflow horizontal nas sete larguras, na posição final da rolagem. A inspeção durante a rolagem, por teclado e a 200% de zoom continua pendente.
- O LCP observado foi de 336–460 ms na base e 928–1392 ms no protótipo. O CLS máximo ficou em torno de 0,012 nos dois conjuntos. Há uma amostra por largura, coletada após disparar a rolagem. Repetir medições pareadas, identificar o elemento de LCP e instrumentar a contagem de requisições. O contador `requests` do script atual começa em zero e não é atualizado. [Métricas da base](baseline/metrics.json) · [Métricas do protótipo](after/metrics.json)
- A execução Playwright interrompida registrou uma falha na Home. A consulta global por “Informações sobre matrículas” encontra o link da Hero e o do rodapé. O reteste deve verificar os dois links nos respectivos landmarks e confirmar o destino de cada um. [Log](testes.txt)

## Reteste local do protótipo

| Comando | Resultado |
| --- | --- |
| `pnpm build` | Código 0. Oito rotas públicas pré-renderizadas. |
| `pnpm typecheck` | Código 0. |
| `pnpm test` | Código 0. 63 testes em 9 arquivos. |
| `pnpm lint` | Código 1. Variável `grid` sem uso em `tests/e2e/footer-editorial.spec.ts:179`. |
| `pnpm test:e2e`, Home e rodapé, 375 e 1366 px | Código 1. 36 passaram, incluindo os 14 casos do rodapé. O teste da Home sobre o link de matrículas falhou nos dois projetos pelo mesmo seletor ambíguo. |
| `git diff --check` | Código 0 para as alterações rastreadas. |

O Playwright padrão encontrou outro build na porta registrada 5219. O reteste focal usou o servidor já existente na 5222 depois de comparar os hashes dos assets servidos com os do build local.

## Manutenção e retomada

`src/components/layout/Footer.tsx` concentra a estrutura e reaproveita o catálogo de navegação e os dados de localização. `footer.css` contém a geometria, os breakpoints e a reserva lateral. `back-to-top.css` trata a integração visual do botão. O controlador de `src/lib/scroll-reveal.ts` recebe o rodapé como raiz adicional sob o mesmo observador do conteúdo. `AppRoutes` mantém a 404 imediata. [SPEC-048](../../../specs/SPEC-048-rodape-editorial.md)
