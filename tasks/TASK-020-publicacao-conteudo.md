# TASK-020 — Publicação de conteúdo autorizado

SPEC: [SPEC-017](../specs/SPEC-017-publicacao-conteudo.md) · Perfil default · 2026-11-25 · Estado: concluída em 2026-12-03

## Registro inicial de 2026-11-25

A confirmação do responsável cobre as 12 fotos do catálogo, o mural de apoiadores e a publicação dos perfis fictícios com o aviso atual. A composição visual usa os designs existentes. O mural publica as três artes oficiais disponíveis, com procedência registrada no catálogo.

- [x] Os builds público e de prévia geraram 6 fotos na Home, 12 na galeria, 3 marcas e 10 retratos carregados de arquivos locais.
- [x] Verificar a versão publicada no Worker. [Evidência da publicação](#publicação-e-verificação-final-em-2026-12-03)

## Escopo vigente

A galeria pública contém as 12 fotos autorizadas. A página Apoiadores exibe Vertys, Primato e Omegasat. Os perfis e retratos demonstrativos ficam restritos à prévia combinada. A Home compacta dá acesso às páginas temáticas pela navegação. [SPEC-017](../specs/SPEC-017-publicacao-conteudo.md) · [SPEC-018](../specs/SPEC-018-publicacao-equipe.md) · [SPEC-019](../specs/SPEC-019-navegacao-por-paginas.md)

## Verificação de 2026-12-03

| Verificação | Domínio canônico público na Vercel | Candidato `d73f33c` no Worker local |
| --- | --- | --- |
| `/galeria` | HTTP 200, 12 fotos | HTTP 200, 12 fotos |
| Marcas autorizadas | Três logos na Home. `/apoiadores` responde HTTP 404 | Três logos em `/apoiadores`, com HTTP 200 |
| Equipe demonstrativa | Seção presente na Home. Os dez retratos respondem HTTP 200. `/equipe` responde HTTP 404 | Seção e referências ausentes da Home e do JavaScript. `/equipe` e os dez retratos respondem HTTP 404 |
| Sitemap | Quatro URLs. `/apoiadores` está ausente | Oito URLs, incluindo `/apoiadores` |

O build local foi servido com `wrangler dev --local` na porta 5219. As 12 fotos originais, as 12 miniaturas e as três artes renderizadas passaram no teste de status e tipo de imagem. A Home servida coincidiu com o arquivo HTML do artefato. [Relatório do Worker local](../.sdd/evidencias/task-020-worker/worker-local.json) · [Relatório do domínio público](../.sdd/evidencias/task-020-worker/dominio-publico.json)

No Chromium a 390 × 844 px, a galeria apresentou as 12 fotos e abriu a ampliação pelo teclado, com retorno do foco ao fechar. As três artes carregaram em Apoiadores, e a Home pública do Worker local omitiu a equipe demonstrativa e seu atalho. [Verificação no Chromium](../.sdd/evidencias/task-020-worker/chromium-local.log)

O CNAME público aponta para `4e76427ea895ee7d.vercel-dns-017.com.`. O Wrangler identificou no Worker `aceffutfutsal` o deployment ativo `fac601b9-85f2-4b63-ad01-79e11b190553` de 2026-11-25 às 17:34 UTC, com 100% do tráfego na versão `20ec3fa4-2f24-4af1-af42-ea94104a7056`. O candidato testado localmente é posterior a esse deployment. [DNS e HTTP](../.sdd/evidencias/task-020-worker/dns-e-http.txt) · [Deployment ativo](../.sdd/evidencias/task-020-worker/worker-ativo.json)

## Handoff — 2026-12-03 — TASK-020

```yaml
task: TASK-020
spec: SPEC-017
from: Codex
to: EPMDEVTECH
state: bloqueada
```

- **Feito.** QA do domínio público e do candidato `d73f33c` no emulador. CI e Quality passaram nesse SHA em `develop`. [CI](https://github.com/epmdevtech/aceffutfutsal/actions/runs/47207164441) · [Quality](https://github.com/epmdevtech/aceffutfutsal/actions/runs/47207164231)
- **Pendências.** A `main` está em `8a54f5f`. O GitHub não lista o ambiente `production` nem os secrets de Cloudflare no repositório. Falta aprovar e preparar a release, publicar o candidato no Worker e repetir o QA de leitura no endereço público confirmado.
- **Risco.** A versão atualmente no domínio canônico expõe o catálogo demonstrativo reservado à prévia. O CNAME e o deployment atuais foram registrados para o plano de rollback. [Checklist do candidato](../docs/RELEASE-1.0.0-CANDIDATO.md#6-rollback-e-aceite)
- **Arquivos.** TASK-020, `PROJECT.md`, checklist do candidato e evidências locais em `.sdd/evidencias/task-020-worker/`.

## Publicação e verificação final em 2026-12-03

Elessandro / EPMDEVTECH autorizou a integração e a publicação pelo Wrangler. O SHA `a27de4d4e2ae969870348eadb3933d12400f4e59` passou em CI e Quality na `develop`, seguiu por avanço rápido para a `main` e passou novamente nos dois workflows. [CI em `develop`](https://github.com/epmdevtech/aceffutfutsal/actions/runs/47211126875) · [Quality em `develop`](https://github.com/epmdevtech/aceffutfutsal/actions/runs/47211126898) · [CI em `main`](https://github.com/epmdevtech/aceffutfutsal/actions/runs/47211986730) · [Quality em `main`](https://github.com/epmdevtech/aceffutfutsal/actions/runs/47211986624)

O build de release foi associado à versão `d8f6cbfd-bb2e-48f5-aa84-bb57ffcd9b6e`. Após a verificação da prévia, o Wrangler promoveu a versão para 100% do tráfego do Worker `aceffutfutsal` às 22:04 UTC, no deployment `77b2eb61-0f70-406d-8754-f295e9e363ee`. Os oito HTMLs e o JavaScript do Worker coincidiram byte a byte com o build. A galeria exibiu as 12 fotos, `/apoiadores` exibiu as três marcas autorizadas, e `/equipe` e os dez retratos demonstrativos retornaram 404. [Worker público](https://aceffutfutsal.elessandrodev.workers.dev/) · [Evidências da release](../.sdd/evidencias/task-020-release/)

O domínio canônico, servido pela Vercel, também passou nos critérios de conteúdo da TASK-020 após a integração na `main`. Em ambos os endereços, a Home e o JavaScript públicos omitem os retratos demonstrativos. O redirecionamento de `/sobre` para `/about` na Vercel foi registrado como pendência da release. A rota `/sobre` do Worker responde HTTP 200. [Galeria pública](https://aceffut.epmdevtech.com.br/galeria) · [Apoiadores públicos](https://aceffut.epmdevtech.com.br/apoiadores) · [Evidências da verificação](../.sdd/evidencias/task-020-release/)

## Handoff de encerramento — 2026-12-03 — TASK-020

```yaml
task: TASK-020
spec: SPEC-017
from: Codex
to: EPMDEVTECH
state: concluída
```

- **Feito.** Integração, publicação e verificação de conteúdo em `a27de4d`. A versão anterior `4e416d94-a2ed-4635-836c-774298af014d` foi registrada como referência de rollback do Worker.
- **Pendências da release.** Revisar o redirecionamento da Vercel, confirmar o destino do domínio canônico e registrar o aceite humano G6. [Checklist](../docs/RELEASE-1.0.0-CANDIDATO.md)
- **Arquivos.** Estado da TASK-020, SPEC-017, `PROJECT.md` e checklist da release. [Evidências locais](../.sdd/evidencias/task-020-release/)
