# Candidato à release 1.1.0 da Aceffut

| Campo | Registro |
| --- | --- |
| Versão | 1.1.0, com Scroll Reveal nas rotas públicas e melhorias visuais na Hero e em Formação |
| Candidato técnico | `3b615e5991969bbd7bd607dd8e1b2fba5a4c874c` em `develop` |
| Destino | Cloudflare Worker `aceffutfutsal` |
| Responsável pelo aceite | Elessandro / EPMDEVTECH |
| Estado | Publicação pelo Wrangler local autorizada em 15/12/2026. CD automático pendente |

## Antes da publicação

- [x] G5 concluído para a [evolução cromática](../reviews/REV-044-evolucao-cromatica-aceffut.md), a [Hero](../reviews/REV-045-hero-geometria-tatica.md), o [piloto](../reviews/REV-046-piloto-scroll-reveal.md) e a [expansão do Scroll Reveal](../reviews/REV-047-expansao-scroll-reveal.md).
- [x] CI e os dois jobs de navegador passaram para o candidato técnico. [CI](https://github.com/epmdevtech/aceffutfutsal/actions/runs/49594619150) · [Quality](https://github.com/epmdevtech/aceffutfutsal/actions/runs/49594618974)
- [x] O build público isolado gerou oito URLs canônicas, 66 arquivos e uma página 404. A inspeção confirmou a ausência das rotas demonstrativas e do índice de comparativos. O manifesto SHA-256 é `76e6d9fd82a015e2b0ce97916e6ceefe23052f157c50b49bb87e15192acb0b22`.
- [x] O Wrangler 3.114.17 concluiu o dry-run do artefato público.
- [x] Worker e domínio canônico responderam HTTP 200 antes da publicação. Ambos serviam os assets anteriores à Hero com geometria tática e ao Scroll Reveal.
- [x] O Wrangler confirmou o deployment `9b6833c4-402f-490d-86be-bc562f7744e2`, com 100% do tráfego na versão `2475d585-615b-4fd3-9f9b-d599538ca188`. A consulta foi feita em 15/12/2026. O `PROJECT.md` ainda registra a versão histórica `d8f6cbfd`.
- [x] Elessandro / EPMDEVTECH autorizou a publicação integrada pelo Wrangler local. A versão está registrada no [changelog](../CHANGELOG.md).
- [ ] Identificar o SHA final e criar a tag.
- [ ] Confirmar novamente o deployment ativo imediatamente antes de alterar o tráfego.

## Após a publicação

- [ ] Registrar SHA, tag, horário, deployment e versão do Worker.
- [ ] Conferir as oito URLs do sitemap, canonicals, assets da Hero e a resposta 404.
- [ ] Conferir a ação de Matrículas na Home e o fluxo de seleção de categoria em Formação.
- [ ] Confirmar que as rotas e os assets demonstrativos permanecem restritos à prévia.
- [ ] Conferir o domínio canônico e registrar o resultado do G6.

## Rollback

Se uma rota crítica ou o fluxo de Matrículas falhar, um asset essencial ficar indisponível ou conteúdo demonstrativo aparecer, redirecionar 100% do tráfego do Worker para a versão confirmada imediatamente antes do deploy. Em seguida, repetir a verificação no Worker e no domínio canônico. O objetivo operacional é restaurar em até 15 minutos após confirmar a regressão. O portal é estático e a mudança dispensa migração de dados. [Procedimento de referência](../.sdd/evidencias/task-020-release/plano-de-rollback.md)
