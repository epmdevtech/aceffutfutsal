# TASK-041 — Refinamento da jornada de Matrículas

```yaml
id: TASK-041
title: Refinamento da jornada de Matrículas
status: in-progress
owner: EPMDEVTECH
spec: SPEC-038
profile: default
created: 2026-12-04
updated: 2026-12-04
```

Consolidar a consulta de matrícula, revisar FAQ e polos e acrescentar o resumo com CTA à Home. [SPEC-038](../specs/SPEC-038-refinamento-matriculas.md)

## Definition of Ready

- [x] Discovery, design AA e SPEC aprovados por Elessandro / EPMDEVTECH em 2026-12-04.
- [x] Escopo e critérios verificáveis para os dois builds.
- [x] Catálogos, canal, mapa e porta estrita identificados.

## Plano de verificação

| Critério | Verificação |
| --- | --- |
| CA-01 | Visitar a rota direta, chegar por Formação, recarregar e testar parâmetros inválidos, vazios e repetidos. |
| CA-02 | Conferir a mensagem genérica e por categoria, a cópia por teclado, a seleção manual e a nova aba para o Instagram. |
| CA-03 | Conferir endereços, URLs de rota, seleção de marcador e cópia do endereço ativo. |
| CA-04 | Conferir as respostas e a expansão por teclado com e sem JavaScript. |
| CA-05 | Conferir resumo e CTA no HTML da Home e verificar onde o mapa é renderizado. |
| CA-06 | Testar somente a jornada e regressões relacionadas, em desktop e mobile. |

## Handoff — 2026-12-04 — TASK-041

```yaml
task: TASK-041
spec: SPEC-038
from: engenharia e design
to: Elessandro / EPMDEVTECH
state: parcial
```

| Item | Registro |
| --- | --- |
| Feito | Painel de Matrículas consolidado, duas rotas de polos acessíveis, FAQ atualizado e resumo da Home com CTA. QA na [REV-039](../reviews/REV-039-refinamento-matriculas.md). |
| Decisões | A categoria exige um único ID válido. A mensagem inicial usa a idade. A Home e o FAQ leem os dados do mesmo catálogo de polos. |
| Pendente | Parecer G5 de design e código. |
| Risco e decisões abertas | Horários, valores, vagas e aulas experimentais continuam sujeitos à confirmação pelo atendimento. |
| Próximo passo | Registrar o parecer G5 da T07. |
| Arquivos tocados | Seleção da categoria, Matrículas, polos, FAQ, fechamento da Home, testes e registros SDD. |
