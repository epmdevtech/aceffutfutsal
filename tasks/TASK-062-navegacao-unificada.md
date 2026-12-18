# TASK-062 — ACEFFUT-UNIFIED-NAVIGATION

```yaml
id: TASK-062
spec: SPEC-057
status: in-progress
owner: EPMDEVTECH
profile: lean
updated: 2026-12-18
created: 2026-12-18
```

Ver [SPEC-057](../specs/SPEC-057-navegacao-unificada.md) para baseline, discovery, proposta de design e critérios de aceite consolidados no formato Lean.

## Handoff — 2026-12-18 — TASK-062

Estado: parcial (implementação e G4 concluídos; G5 humano pendente).

- Feito: branch `develop` atualizada; imagem humana conferida; Limelight desktop e modal fullscreen mobile implementados com tokens e catálogo de destinos existentes; testes adaptados para o novo contexto modal e regressões direcionadas aprovadas.
- Pendente: aceite humano G5, Impeccable quando disponível.
- Decisões: manter React/Vite/SSG e o contrato adaptativo da SPEC-047; usar o formato Lean. Painel em diálogo nativo fora do Header e retorno ao topo oculto enquanto aberto. A matéria individual conserva `aria-current="location"` segundo o contrato de navegação existente.
- Riscos: Impeccable não disponível localmente; checagens direcionadas de contraste, dimensões e overflow registradas na REV-058. A validação ocorreu no Chromium.
- Próximo passo: revisar as quatro capturas e o parecer técnico da [REV-058](../reviews/REV-058-navegacao-unificada.md), registrar aceite humano G5.
- Arquivos tocados: `src/components/layout/Header.tsx`, `src/components/layout/back-to-top.css`, `src/styles/globals.css`, testes direcionados de Header, navegação, Home, galeria, identidade da equipe, design, refinamentos e Scroll Reveal; SPEC-057, TASK-062, REV-058, PROJECT.md, knowledge/stack.md e quatro capturas em `docs/audits/unified-navigation/`.
- Contexto para retomar: `pnpm build`, `pnpm typecheck`, `pnpm test:e2e tests/e2e/header-unified.spec.ts --project 'Desktop Standard (1366px)'`. Prévia na porta 5219. Alterações locais na `develop`, sem commit, push, merge ou deploy.

## Evidências de baseline

- `pnpm build` e `pnpm typecheck`: aprovados.
- `pnpm test:e2e tests/e2e/header-adaptive.spec.ts tests/e2e/header-navigation.spec.ts --project 'Mobile Modern (390px)' --project 'Tablet (768px)' --project 'Desktop Standard (1366px)' --workers=2`: 46 aprovados, 2 saltos previstos de testes mobile no desktop, em 1,5 min.
- Impeccable: executável não encontrado no PATH; tentativa offline expirou. Resultados e inspeção manual na REV-058.
