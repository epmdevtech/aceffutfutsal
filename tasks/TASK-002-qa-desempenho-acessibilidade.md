# TASK-002 — Corrigir desempenho móvel e acessibilidade da home

```yaml
id: TASK-002
title: Corrigir desempenho móvel e acessibilidade da home
status: done
owner: EPMDEVTECH
spec: SPEC-001
profile: default
created: 2026-11-23
updated: 2026-11-23
```

## Objetivo

Corrigir os desvios de acessibilidade e investigar a variação de desempenho móvel observada na home do commit `c86fc31`. A tarefa segue RNF-01 e RNF-02 da [SPEC-001](../specs/SPEC-001-site-institucional.md) e o [DESIGN-001](../specs/DESIGN-001-site-institucional.md). A linha de base e o estado do G5 estão na [REV-001](../reviews/REV-001-site-institucional.md).

## Escopo

- Repetir a auditoria móvel em condições controladas. Investigar o atraso do subtítulo do hero, a avaliação do JavaScript inicial e as imagens de seções abaixo da dobra carregadas no início. Corrigir as causas de lentidão que forem reproduzidas.
- Corrigir o contraste de textos secundários, os nomes acessíveis de links que divergem dos rótulos visíveis e a hierarquia do título auxiliar da FAQ.
- Reexecutar a auditoria e registrar resultados de desempenho, contraste e semântica. Verificar no navegador o foco e a navegação depois das correções.

## Critérios de aceite

- [x] Home com LCP abaixo de 2,0 s no Lighthouse. Duas medições móveis de 1,53 s e 1,60 s e uma desktop de 0,82 s.
- [x] Home com nota de desempenho Lighthouse de pelo menos 90 nos dois perfis. Móvel com 95 e 94 pontos e desktop com 100 pontos.
- [x] Auditorias de contraste, hierarquia de títulos e nomes acessíveis passaram no build final.
- [x] Build, lint, tipos, testes unitários e E2E passam após as correções. Vitest passou com 20 testes e o Playwright passou com 55 testes por cenário.
- [x] Evidências anexadas à REV-001, com os anúncios do Orca para navegação, galeria, FAQ e os dois cenários de matrícula.

## Verificação

| Verificação | Como reproduzir |
| --- | --- |
| Lighthouse | Executar `pnpm build`, servir com `pnpm preview` na porta 5219 e medir a home com Lighthouse 13.4.0. Usar o perfil móvel padrão e `--preset=desktop`, com as categorias `performance,accessibility` |
| Acessibilidade | Conferir `color-contrast`, `heading-order` e `label-content-name-mismatch`. Testar teclado, zoom e leitor de tela nos fluxos de navegação, galeria e matrícula |
| Regressão | Executar `pnpm lint`, `pnpm format:check`, `pnpm typecheck`, `pnpm test`, `pnpm build` e `pnpm test:e2e` em ambiente controlado |

## Dependências

- [x] SPEC-001 e DESIGN-001 aprovados.
- [x] Build e ambiente local na porta 5219 reproduzíveis.
- [x] Auditoria inicial disponível na REV-001.

## Handoff

- **Estado:** concluída. G5 aprovado por Elessandro / EPMDEVTECH em 2026-11-23 para o commit `2429b3a`.
- **Feito:** ajustes de contraste, hierarquia e nomes acessíveis, imagens responsivas na seção Sobre, anúncio da troca de fotos e gerenciamento de foco na confirmação e no reinício do formulário.
- **Evidência:** resultados comparados com a linha de base na [REV-001](../reviews/REV-001-site-institucional.md).
- **Próximo passo:** preparar a release com o candidato aprovado e o [checklist de G6](../docs/RELEASE-1.0.0.md).
- **Arquivos tocados:** componentes da home e do cabeçalho e rodapé, `tests/e2e/home.spec.ts`, `docs/DEPLOYMENT.md`, `PROJECT.md`, `knowledge/stack.md`, a REV-001 e esta TASK.
