# TASK-063 — ACEFFUT-GLOBAL-TYPOGRAPHY-REFINEMENT

```yaml
id: TASK-063
spec: SPEC-058
status: done
owner: EPMDEVTECH
profile: lean
updated: 2026-12-18
created: 2026-12-18
```

Ver [SPEC-058](../specs/SPEC-058-sistema-tipografico-global.md) para baseline, direção e critérios de aceite consolidados no formato Lean.

## Handoff — 2026-12-18 — TASK-063

Estado: concluída — implementação, G4 e G5 aprovados por Elessandro / EPMDEVTECH em 2026-12-18.

- Feito: fontes locais Barlow Condensed 700/800 e Source Sans 3 Variable 400–700 com licença OFL; tokens globais em `@theme`; aplicação tipográfica em Header, menu mobile, Hero, Sobre, Formação, Metodologia, Equipe, Matrículas, Localização, Apoiadores, Notícias, artigo, rodapé, preloader e 404; preloads no HTML e SSG; artigo com 68 ch; Limelight recalculado após `document.fonts.ready`; teste E2E `typography.spec.ts`; capturas em `docs/audits/typography/`; REV-059 registrada.
- Verificações: `pnpm typecheck`, `pnpm build`, `pnpm lint`, `pnpm format:check`, `pnpm test` (74 testes) aprovados; Playwright direcionado com 6 testes de tipografia e 83 testes de regressão aprovados, 4 saltos previstos.
- Pendente: nada; commit, push e merge na `main` autorizados no aceite G5.
- Decisões: Barlow Condensed 600 removida das declarações e mantida em `public/fonts` sem uso como legado; `--text-base` alinhado ao corpo; artigo limitado a 68 ch; sem dependências novas.
- Riscos: Impeccable ausente no PATH; inspeção visual e de estilos computados feita diretamente em Chromium.
- Arquivos tocados: `index.html`, `src/styles/globals.css`, `src/components/layout/*`, `src/components/ui/timeline.css`, `src/features/**`, `public/fonts/*`, `tests/e2e/typography.spec.ts`, `docs/audits/typography/*`, `specs/SPEC-058-sistema-tipografico-global.md`, `reviews/REV-059-tipografia-global.md`, `PROJECT.md`, `knowledge/stack.md`, `tasks/TASK-063-tipografia-global.md`.
