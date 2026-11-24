# TASK-005 — Auditoria e refinamento do protótipo ACEFF

```yaml
id: TASK-005
title: Auditoria e refinamento do protótipo ACEFF
status: in-progress
owner: EPMDEVTECH
spec: SPEC-002
profile: default
created: 2026-11-24
updated: 2026-11-24
```

## Objetivo

Executar a auditoria do briefing em três lotes revisáveis, com a mesma estrutura de páginas, os ativos de marca e fotografia existentes e a infraestrutura do MVP.

| Lote | Superfícies previstas | Verificação |
| --- | --- | --- |
| Identidade e acabamento | `src/styles/globals.css`, `index.html`, layout compartilhado e componentes de home, blog e campeonatos | CA-01 e CA-02 com comparação antes/depois |
| Conteúdo e engenharia | Componentes e Markdown afetados, rotas, metadados e geração SSG conforme achados confirmados | CA-03 a CA-07 com revisão editorial, browser, SEO e regressão dos fluxos |
| Automação e entrega | Suítes e validação de conteúdo, workflows existentes e documentação de design e auditoria | CA-08 e CA-09 com evidência local e parecer G5 |

## Definition of Ready

- [x] Escopo e aceite verificáveis na [SPEC-002](../specs/SPEC-002-auditoria-identidade-aceff.md).
- [x] [DISC-002](../specs/DISC-002-identidade-visual-aceff.md) e [DESIGN-002](../specs/DESIGN-002-refinamento-identidade-aceff.md) preparados para revisão.
- [x] Referência de marca, porta 5219 e caminhos de teste identificados.
- [x] Elessandro / EPMDEVTECH aprovou G1, G2 e G3 em 2026-11-24.

## Aceite e evidência

- [x] CA-01 e CA-02 · Paleta, estilos computados, CTA, fotografias, acabamento e comparação visual.
- [x] CA-03 · Revisão editorial, exemplos sinalizados, rascunhos preservados e auditoria estática.
- [x] CA-04 · Contraste, foco, teclado, Lighthouse e Orca nos fluxos críticos conferidos.
- [x] CA-05 e CA-06 · Quatro rotas em nove larguras, imagens locais, ausência de overflow, acesso direto, SSG, SEO e 404.
- [ ] CA-07 · Limpeza técnica e bundles menores verificados. O LCP móvel simulado excedeu 2 s.
- [ ] CA-08 · Lint, formato, tipos, conteúdo, build, unitários, Playwright nos dois cenários, Docker e dry-run verdes localmente. Execução remota depende de publicação autorizada.
- [x] CA-09 · Design system, relatório e capturas comparativas registrados.

## Handoff — 2026-11-24 — TASK-005

- **Estado** · Refinamento aplicado na `develop` sobre `c18880f`. G1, G2 e G3 aprovados. G5 pendente.
- **Feito** · Bordô e vinho centralizados, CTAs tipográficos, revisão do texto público, resposta 404, derivada WebP do hero e regressões automatizadas. [Relatório](../docs/audits/VISUAL_AND_CODE_QUALITY_AUDIT.md)
- **Pendências** · Verificação remota, parecer humano G5 e meta móvel de LCP. Confirmar institucionalmente slogan, categorias, vínculos e autorizações de publicação.
- **Próximo passo** · Acompanhar o critério de performance móvel e submeter o diff e as evidências à [REV-004](../reviews/REV-004-identidade-visual-aceff.md).
- **Arquivos tocados** · Conteúdo, CSS e componentes públicos, gerador SSG, testes, workflow CI, lockfile, ativo derivado e documentação rastreada no relatório.
