# Candidato à release 1.1.0 da Aceffut

| Campo | Registro |
| --- | --- |
| Versão | 1.1.0, com Scroll Reveal nas rotas públicas e melhorias visuais na Hero e em Formação |
| SHA publicado | `44276c8b5da288473eafd5296fc535c361cbe22f`, tag `v1.1.0` |
| Destino | Cloudflare Worker `aceffutfutsal` |
| Responsável pelo aceite | Elessandro / EPMDEVTECH |
| Estado | Publicada e verificada pelo Wrangler local em 15/12/2026. CD automático pendente |

## Antes da publicação

- [x] G5 concluído para a [evolução cromática](../reviews/REV-044-evolucao-cromatica-aceffut.md), a [Hero](../reviews/REV-045-hero-geometria-tatica.md), o [piloto](../reviews/REV-046-piloto-scroll-reveal.md) e a [expansão do Scroll Reveal](../reviews/REV-047-expansao-scroll-reveal.md).
- [x] CI e os dois jobs de navegador passaram para o SHA publicado. [CI](https://github.com/epmdevtech/aceffutfutsal/actions/runs/49598812120) · [Quality](https://github.com/epmdevtech/aceffutfutsal/actions/runs/49598812105)
- [x] O build público isolado gerou oito URLs canônicas, 66 arquivos e uma página 404. A inspeção confirmou a ausência das rotas demonstrativas e do índice de comparativos. O manifesto SHA-256 é `76e6d9fd82a015e2b0ce97916e6ceefe23052f157c50b49bb87e15192acb0b22`.
- [x] O Wrangler 3.114.17 concluiu o dry-run do artefato público.
- [x] Worker e domínio canônico responderam HTTP 200 antes da publicação. Ambos serviam os assets anteriores à Hero com geometria tática e ao Scroll Reveal.
- [x] O Wrangler confirmou o deployment `9b6833c4-402f-490d-86be-bc562f7744e2`, com 100% do tráfego na versão `2475d585-615b-4fd3-9f9b-d599538ca188`. Essa era a versão ativa em 15/12/2026.
- [x] Elessandro / EPMDEVTECH autorizou a publicação integrada pelo Wrangler local. A versão está registrada no [changelog](../CHANGELOG.md).
- [x] O SHA final coincide com a tag `v1.1.0`. O artefato final, gerado com Node 22.23.1, coincide byte a byte com o build público validado.
- [x] O deployment anterior e seus 100% de tráfego foram reconfirmados imediatamente antes da publicação.

## Após a publicação

- [x] A Cloudflare registrou o deployment `839f7220-5876-4568-a080-ce9c4a384fb4` em 15/12/2026 às 14:16:43 BRT, com 100% do tráfego na versão `f084d359-bf8c-4a5a-b7ec-70b01e271447`.
- [x] As oito URLs do sitemap retornaram HTTP 200 com a canonical esperada. O sitemap, o JavaScript e o CSS do Worker coincidiram com o build. Uma URL inexistente retornou HTTP 404.
- [x] No Chromium móvel, o CTA da Hero abriu Matrículas por teclado. Em Formação, selecionar SUB-17 abriu Matrículas com a categoria preenchida. O navegador não registrou erros JavaScript no fluxo.
- [x] As rotas de Equipe, Trajetórias, Projetos sociais e o índice de comparativos retornaram HTTP 404 no Worker.
- [x] A Home no domínio canônico respondeu HTTP 200 com a composição nova e os mesmos arquivos CSS e JavaScript. O JavaScript coincidiu por SHA-256. O DNS continua apontando para a Vercel.

Elessandro / EPMDEVTECH autorizou o G6 para o Worker em 15/12/2026. O secret do GitHub para o CD automático permanece pendente. [Worker](https://aceffutfutsal.elessandrodev.workers.dev/) · [Domínio canônico](https://aceffut.epmdevtech.com.br/)

## Rollback

Se uma rota crítica ou o fluxo de Matrículas falhar, um asset essencial ficar indisponível ou conteúdo demonstrativo aparecer, redirecionar 100% do tráfego do Worker para `2475d585-615b-4fd3-9f9b-d599538ca188`. Em seguida, repetir a verificação no Worker e no domínio canônico. O objetivo operacional é restaurar em até 15 minutos após confirmar a regressão. O portal é estático e a mudança dispensa migração de dados. [Procedimento de referência](../.sdd/evidencias/task-020-release/plano-de-rollback.md)
