# Preparação da release da SPEC-043

O checklist abaixo registra o candidato da SPEC-043. A publicação posterior que integrou esse recorte está registrada na [release 1.1.0](RELEASE-1.1.0-CANDIDATO.md).

| Campo | Registro |
| --- | --- |
| Candidato validado em `develop` | `cc59c039a53068b5ce34988e934efcf1afc35d65`, sobre a base `439dfc91f9da58b7ca144d49f23659d39cf0ab2b` |
| Versão proposta | `1.0.1`, ajuste visual compatível sobre a tag `v1.0.0` |
| Estado | G5 aprovado. CI e Quality concluídos em `develop`. Preparação do G6 em andamento |
| Aprovador de release | Elessandro / EPMDEVTECH |

O recorte inclui a abertura de Formação, o painel de categorias e o CTA de Matrículas na Home. Rotas, acervo, canal de contato e configuração de publicação seguem o recorte aprovado. [SPEC-043](../specs/SPEC-043-evolucao-cromatica-aceffut.md) · [REV-044](../reviews/REV-044-evolucao-cromatica-aceffut.md)

## Artefato público verificado em 13/12/2026

- [x] Regerar o build público e o prototype em cópia isolada com Node 22.23.1. O build público tem oito URLs canônicas e 66 arquivos. Os arquivos de publicação coincidem byte a byte com o artefato público ensaiado no G4. O índice `__revisao/` serve às comparações locais e fica fora do pacote público.
- [x] Verificar o recorte público. O sitemap lista as oito rotas previstas, o HTML estático tem as URLs canônicas esperadas e a 404 traz `noindex, follow`. O pacote inclui as três artes de apoiadores autorizadas. Equipe, retratos demonstrativos e demais rotas reservadas ficam fora do pacote público. O prototype continua com `Disallow: /`, sitemap vazio e páginas com `noindex, nofollow`.
- [x] Validar a configuração de empacotamento com `wrangler deploy --dry-run` no Wrangler 3.114.17. [Configuração](../wrangler.jsonc)
- [x] Revalidar o incidente histórico de `/sobre`. O domínio público e o Worker responderam HTTP 200 sem redirecionamento, com título e H1 de Sobre e o canonical público esperado. [Domínio canônico](https://aceffut.epmdevtech.com.br/sobre) · [Worker](https://aceffutfutsal.elessandrodev.workers.dev/sobre)

O SHA-256 do manifesto público é `61cc07a2c66d3e735d929da7bfd1728f5e255080214b63fac69f91d316e59a0a`. O manifesto usa UTF-8 e linhas no formato `<sha256 do arquivo>  <caminho relativo>` ordenadas por caminho.

## Antes da publicação

- [x] Registrar o aceite humano do G5, marcar a SPEC como verificada e encerrar as duas tarefas. [REV-044](../reviews/REV-044-evolucao-cromatica-aceffut.md#parecer-g5)
- [x] Registrar as mudanças aprovadas no changelog, na seção de alterações ainda sem publicação. [CHANGELOG](../CHANGELOG.md#não-publicado)
- [x] Registrar o candidato aprovado pelo G5 em `develop` e vincular CI e Quality ao mesmo SHA. Ambos passaram em 13/12/2026 para `cc59c039a53068b5ce34988e934efcf1afc35d65`. [CI](https://github.com/epmdevtech/aceffutfutsal/actions/runs/49163064915) · [Quality](https://github.com/epmdevtech/aceffutfutsal/actions/runs/49163064877)
- [ ] Confirmar a versão SemVer e escolher o SHA a promover. Se a preparação da versão gerar um novo commit, validar CI e Quality para o novo SHA. Qualquer push na `main` aciona o workflow que publica após CI e Quality passarem. [Deploy](../.github/workflows/deploy.yml)
- [ ] Confirmar o destino da publicação e as variáveis públicas do build. Conferir o recorte e o manifesto no build do SHA escolhido. [Pendências do projeto](../PROJECT.md#9-riscos-e-pendências)
- [ ] Confirmar a versão e o deployment do Worker que atendem tráfego imediatamente antes da mudança. Registrar os identificadores no checklist. A referência histórica fica no plano de rollback. [Plano operacional](../.sdd/evidencias/task-020-release/plano-de-rollback.md)
- [ ] Obter a autorização humana para iniciar a publicação e vincular a tag ao SHA aprovado.

## Após a publicação

- [ ] Registrar data, responsável, SHA, tag, domínio, versão e deployment do Worker. Conferir status HTTP das oito rotas, metadados, sitemap e 404 de uma URL inexistente.
- [ ] Na Home, conferir o CTA de Matrículas com teclado. Em Formação, selecionar uma categoria, confirmar o destino em Matrículas e o contato institucional. Conferir também Galeria e Apoiadores.
- [ ] Confirmar ausência de Equipe, retratos demonstrativos e índice de comparativos no ambiente público. Conferir os logs da operação e registrar o aceite humano do G6. [Gate de release](../standards/quality-gates.md#8-g6--release)

Se uma rota essencial falhar, o contato de Matrículas ficar indisponível ou conteúdo reservado aparecer, o operador autorizado deve restaurar a versão do Worker registrada antes da publicação, direcionar 100% do tráfego para ela e repetir as verificações do domínio, das rotas críticas e da 404. [Procedimento de rollback](../.sdd/evidencias/task-020-release/plano-de-rollback.md)
