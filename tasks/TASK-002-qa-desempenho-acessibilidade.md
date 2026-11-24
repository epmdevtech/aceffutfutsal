# TASK-002 — Corrigir desempenho móvel e acessibilidade da home

```yaml
id: TASK-002
title: Corrigir desempenho móvel e acessibilidade da home
status: ready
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

- [ ] Home com LCP abaixo de 2,0 s no Lighthouse, nos perfis móvel e desktop, sobre o build de produção.
- [ ] Home com nota de desempenho Lighthouse de pelo menos 90 nos dois perfis, conforme DISC-001.
- [ ] Contraste de pelo menos 4,5:1 em texto normal e 3:1 em texto grande nos elementos auditados. Corrigir os achados de hierarquia e de nome acessível.
- [ ] Build, lint, tipos, testes unitários e E2E passam após as correções.
- [ ] Evidências anexadas à REV-001, com verificação dos estados e do fluxo principal com leitor de tela antes do aceite final.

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

- **Estado:** pronta para implementação.
- **Diagnóstico a reproduzir:** a home entrega um cabeçalho simplificado no HTML inicial e monta o hero completo no React. Na medição inicial, o subtítulo do hero apareceu como elemento do LCP. Investigar o caminho de renderização antes de escolher a correção.
- **Próximo passo:** corrigir os achados documentados e comparar o build com a linha de base da REV-001.
