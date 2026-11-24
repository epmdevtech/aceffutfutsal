# TASK-003 — Corrigir configuração de assets estáticos no Wrangler

```yaml
id: TASK-003
title: Corrigir configuração de assets estáticos no Wrangler
status: ready
owner: EPMDEVTECH
spec: SPEC-001
profile: default
created: 2026-11-23
updated: 2026-11-23
```

## Defeito

O build do candidato `2429b3a` passou. O Wrangler 3.114.17 rejeitou `wrangler.jsonc` no dry-run porque `assets.binding` está configurado sem um script de Worker. Isso impede a publicação estática prevista na [SPEC-001](../specs/SPEC-001-site-institucional.md) e na [ADR-0002](../adr/0002-stack-frontend-ssg.md).

## Correção e critérios de aceite

- [ ] Remover a declaração `assets.binding` da configuração usada pelo workflow. Preservar o diretório `dist` e as regras de roteamento já definidas.
- [ ] Executar `pnpm build` e `pnpm exec wrangler deploy --dry-run --outdir <pasta-temporária>` com a configuração versionada. O dry-run deve concluir com código 0.
- [ ] Registrar a evidência no [checklist de release](../docs/RELEASE-1.0.0.md).

## Evidência de preparação

Em uma cópia temporária do mesmo arquivo, a remoção de `assets.binding` permitiu concluir o dry-run com código 0. A cópia usou o mesmo diretório de assets com caminho absoluto. A configuração versionada continua sendo o alvo da correção.

## Handoff

- **Estado:** pronta para implementação. A SPEC aprovada já cobre o deploy de assets estáticos.
- **Próximo passo:** aplicar a correção em `wrangler.jsonc` e repetir o dry-run com o arquivo versionado. A revisão deste ajuste e a aprovação da publicação seguem o fluxo de release.
