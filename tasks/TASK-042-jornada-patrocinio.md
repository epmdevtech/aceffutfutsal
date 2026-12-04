# TASK-042 — Refinamento da jornada de patrocínio

```yaml
id: TASK-042
title: Refinamento da jornada de patrocínio
status: in-progress
owner: EPMDEVTECH
spec: SPEC-039
profile: default
created: 2026-12-04
updated: 2026-12-04
```

Apresentar parceiros e atuação comprovada em Apoiadores e consolidar o contato com empresas pelo Instagram institucional. [SPEC-039](../specs/SPEC-039-jornada-patrocinio.md)

## Definition of Ready

- [x] Discovery, design AA, SPEC e os dois resumos para uso público em Apoiadores aprovados por Elessandro / EPMDEVTECH em 2026-12-04.
- [x] Catálogo de marcas, fontes, canal institucional e critérios verificáveis definidos.
- [x] Builds e porta estrita identificados. Linha de base direcionada validada.

## Plano de verificação

| Critério | Verificação |
| --- | --- |
| CA-01 | Abrir Apoiadores pela Home e conferir os logotipos confirmados e suas proporções nos dois builds. |
| CA-02 | Conferir texto, datas e fontes dos dois registros no HTML e no navegador. Verificar as regras de publicação do acervo. |
| CA-03 | Acionar por teclado a ação principal e validar nova aba protegida e rota exclusiva. |
| CA-04 | Comparar mensagem exibida, cópia e seleção manual. Verificar contato e texto sem JavaScript. |
| CA-05 | Validar mobile, desktop, contraste e foco e exercitar a separação das artes de demonstração. |

## Handoff — 2026-12-04 — TASK-042

```yaml
task: TASK-042
spec: SPEC-039
from: engenharia e design
to: Elessandro / EPMDEVTECH
state: parcial
```

| Item | Registro |
| --- | --- |
| Feito | Apoiadores reúne vitrine, dois registros datados e contato pelo Instagram com mensagem para empresas. QA na [REV-040](../reviews/REV-040-jornada-patrocinio.md). |
| Decisões | O aceite dos dois resumos vale para esta página. O texto copiável é apresentado junto à ação de contato institucional. |
| Pendente | Parecer G5 de design e código. |
| Riscos e decisões abertas | Modalidades de apoio, valores e contrapartidas dependem de autorização institucional. |
| Próximo passo | Registrar o parecer G5 da T08. |
| Arquivos tocados | Página Apoiadores, fontes dos registros, cópia compartilhada de mensagem, testes direcionados e registros SDD. |
