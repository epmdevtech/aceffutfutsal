# TASK-061 — Abertura institucional da Home

```yaml
id: TASK-061
spec: SPEC-056
status: done
owner: EPMDEVTECH
profile: lean
created: 2026-12-17
updated: 2026-12-17
```

## Escopo

Implementar o `BrandPreloader` na stack React/Vite vigente, coordenar o Scroll Reveal e validar com Playwright direcionado. Não realizar commit, push, merge ou deploy.

## Handoff — 2026-12-17

- **Estado.** Implementação e QA local concluídos; G5 humano pendente.
- **Feito.** Camada fixa com contornos SVG 3D, escudo oficial, wordmark progressivo e cortina; execução única por sessão; interrupção por entrada; timeout 3600 ms; fallbacks de sessão, escudo, reduced motion e sem JS; coordenação com Scroll Reveal.
- **Arquivos tocados.** `src/components/layout/BrandPreloader.tsx`, `brand-preloader.css`, `src/lib/brand-intro.ts`, `src/app/App.tsx`, `src/app/routes.tsx`, `tests/e2e/brand-preloader.spec.ts`, registros SDD, evidências.
- **Evidências.** `.sdd/evidencias/brand-preloader/` (8 quadros por viewport em 390 × 844 e 1440 × 900). 18/18 testes novos e regressão direcionada de Home, Header e Scroll Reveal aprovados.
- **Pendência.** Aceite G5 humano e, se solicitado, commit local na `develop`.
