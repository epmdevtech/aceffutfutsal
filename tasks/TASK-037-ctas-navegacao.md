# TASK-037 — CTAs e navegação

```yaml
id: TASK-037
owner: EPMDEVTECH
created: 2026-12-04
status: in-progress
spec: SPEC-034
profile: default
```

Executar a T02 conforme a [SPEC-034](../specs/SPEC-034-ctas-navegacao.md). Reutilizar a orientação de patrocínio que já existia na prévia, remover links vizinhos equivalentes de Notícias e alinhar o rótulo do atalho de contato do FAQ. Corrigir outros destinos somente quando a verificação comprovar uma falha.

Verificar os critérios CA-CTA-01 a CA-CTA-04 com testes de Apoiadores, Notícias, FAQ, Formação e links estruturais. Conferir os builds público e de prévia, navegação por teclado e HTML sem JavaScript. Registrar a revisão e o commit local.

## Handoff — 2026-12-04 — TASK-037

Estado: parcial, com implementação e G4 concluídos. Aguarda revisão independente G5.

- **Feito.** Contato comercial aprovado nos dois builds, CTAs equivalentes removidos em Notícias e rótulo do FAQ alinhado ao destino.
- **Evidência.** Testes direcionados, verificação dos destinos internos, inspeção do HTML e capturas na [REV-035](../reviews/REV-035-ctas-navegacao.md).
- **Decisão.** Preservar as rotas, âncoras e retornos que passaram na verificação. Reutilizar o contato previamente validado na prévia. [SPEC-034](../specs/SPEC-034-ctas-navegacao.md)
- **Próximo passo.** Revisão independente de design e código.
- **Arquivos tocados.** Composição de páginas, dado e componente de Apoiadores, Notícias, FAQ, build estático, testes direcionados e documentação SDD.
