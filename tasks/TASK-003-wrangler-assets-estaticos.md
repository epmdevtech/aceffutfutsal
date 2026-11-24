# TASK-003 — Corrigir configuração de assets estáticos no Wrangler

```yaml
id: TASK-003
title: Corrigir configuração de assets estáticos no Wrangler
status: in-progress
owner: EPMDEVTECH
spec: SPEC-001
profile: default
created: 2026-11-23
updated: 2026-11-23
```

## Defeito

O build do candidato `2429b3a` passou. O Wrangler 3.114.17 rejeitou `wrangler.jsonc` no dry-run porque `assets.binding` está configurado sem um script de Worker. Isso impede a publicação estática prevista na [SPEC-001](../specs/SPEC-001-site-institucional.md) e na [ADR-0002](../adr/0002-stack-frontend-ssg.md).

## Correção e critérios de aceite

- [x] Remover a declaração `assets.binding` da configuração usada pelo workflow. O diretório `dist` e as regras de roteamento foram preservados.
- [x] Executar `pnpm build` e o dry-run com a configuração do repositório. Ambos concluíram com código 0.
- [x] Registrar a evidência no [checklist de release](../docs/RELEASE-1.0.0.md).

## Evidência de preparação

Em uma cópia temporária do mesmo arquivo, a remoção de `assets.binding` permitiu concluir o dry-run com código 0. A cópia usou o mesmo diretório de assets com caminho absoluto. A configuração versionada continua sendo o alvo da correção.

## Evidência da implementação

- O build de produção gerou quatro rotas HTML, sitemap e robots.txt.
- O Wrangler 3.114.17 executou `pnpm exec wrangler deploy --dry-run --config wrangler.jsonc --outdir <pasta-temporária>` com código 0. A saída registrou `No bindings found.` e `--dry-run: exiting now.`
- A checagem de formatação de `wrangler.jsonc` passou.
- No emulador isolado, as quatro rotas, sitemap e robots.txt responderam com HTTP 200. O artigo direto continha Open Graph e o texto pré-renderizado. `/noticias/` redirecionou para `/noticias` com HTTP 307.
- O emulador local informou que usou a data de compatibilidade `2025-07-18` em vez da data `2026-11-23` da configuração. O teste acima cobre o roteamento local nessa versão do runtime.

## Handoff

- **Estado:** correção implementada e verificada na `develop` local. Revisão independente do ajuste pendente.
- **Próximo passo:** registrar o parecer da correção na [REV-002](../reviews/REV-002-wrangler-assets-estaticos.md) antes de promover o novo candidato à release.
- **Arquivos tocados:** `wrangler.jsonc`, checklist de release, `PROJECT.md`, `knowledge/stack.md` e esta tarefa.
