# TASK-056 — Aplicar o sistema fotográfico às rotas elegíveis

```yaml
id: TASK-056
spec: SPEC-051
status: done
owner: EPMDEVTECH
profile: default
created: 2026-12-17
depends_on: [TASK-055]
```

## Objetivo e escopo

Aplicar o recorte validado no piloto às fotografias editoriais de Home, Sobre, Formação, Equipe e Notícias. Preservar fontes de dados, proporções, enquadramentos e exceções registradas. [SPEC-051](../specs/SPEC-051-sistema-fotografico.md)

## Plano de execução e verificação

1. Reusar o `PhotoFrame` ou sua classe em containers existentes. Conservar a linha do tempo, os catálogos e as regras de publicação.
2. Medir CA-01 e CA-05 em builds público e de prévia, com matrix de estilos, smoke e capturas comparáveis.
3. Consolidar CA-06 com builds, testes, Impeccable, performance e guia de manutenção no review integrado.

## Handoff — 2026-12-17 — TASK-056

- **Estado.** Aplicação global concluída com aceite G5 em 17/12/2026. [REV-052](../reviews/REV-052-sistema-fotografico.md#aceite-g5)
- **Feito.** Recorte de 8 px nas superfícies fotográficas elegíveis. QA em builds público e de prévia, incluindo a preservação da Hero, de marcas, de focos editoriais e da linha do tempo.
- **Evidências e ressalvas.** Comparativos, acessibilidade, Impeccable, desempenho local e retestes estão na [REV-052](../reviews/REV-052-sistema-fotografico.md).
- **Continuidade.** Referenciar o aceite integrado na preparação da release que incluir o sistema fotográfico.
- **Áreas tocadas.** Home, Sobre, Formação, Equipe, Notícias, testes, auditoria e guia de manutenção.

## Handoff — 2026-12-17 — Publicação da SPEC-051

- **Estado.** Commit da SPEC-051 concluído. Publicação do candidato integrado bloqueada pelo G5 pendente da [TASK-053](TASK-053-grade-editorial-noticias.md).
- **Feito.** Elessandro / EPMDEVTECH autorizou o commit e a publicação na Cloudflare. O commit local `6a5618124b6e23c2a87cbd4761276c1fd182e76f` foi validado em cópia isolada com Node 22.23.1. Passaram build público, lint, TypeScript e 74 testes unitários. Os 79 arquivos gerados coincidiram por SHA-256 com o build público aprovado. O sitemap contém oito URLs e a 404 está presente.
- **Pendente.** O build inclui a busca, os filtros e os cards da SPEC-049 dentro da linha do tempo. A [REV-050](../reviews/REV-050-grade-editorial-noticias.md) registra o G5 da grade editorial em aberto. A consulta ao Worker e ao domínio canônico retornou HTTP 403 no ambiente de execução. A versão ativa e a referência atual de rollback ainda precisam ser confirmadas.
- **Próximo passo.** Encerrar o G5 da TASK-053 e retomar o [fluxo de release](../workflows/release.md) para o candidato integrado.
- **Arquivos tocados.** As mudanças da SPEC-051 e do changelog estão no commit acima. Este registro de publicação foi acrescentado à TASK-056 após a validação.

**Atualização.** O G5 da grade de Notícias foi aprovado em `1cb5dff`. A `main` foi promovida para esse SHA e CI e Quality passaram. O deploy automático falhou porque o Wrangler não recebeu `CLOUDFLARE_API_TOKEN`. O Worker e o domínio canônico já serviam JS e CSS iguais aos do candidato antes da etapa de deploy. A consulta não identificou a versão ativa do Worker. [Aceite G5](../reviews/REV-050-grade-editorial-noticias.md#aceite-g5) · [Workflow da main](https://github.com/epmdevtech/aceffutfutsal/actions/runs/50171220858)
