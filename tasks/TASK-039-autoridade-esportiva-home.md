# TASK-039 — Conquistas e impacto social na Home

```yaml
id: TASK-039
title: Conquistas e impacto social na Home
status: in-progress
owner: EPMDEVTECH
spec: SPEC-036
profile: default
created: 2026-12-04
updated: 2026-12-04
```

## Objetivo e escopo

Executar a T05 conforme o recorte da prévia aprovado na [SPEC-036](../specs/SPEC-036-autoridade-esportiva-home.md). A Home usa as seleções editoriais atuais, oferece acesso aos catálogos e mantém as trajetórias fictícias na página demonstrativa existente. A ampliação do acervo e a autorização pública dos registros têm fluxo editorial próprio.

## Definition of Ready

- [x] Discovery, design AA e SPEC aprovados por Elessandro / EPMDEVTECH em 2026-12-04.
- [x] Critérios de aceite verificáveis, escopo restrito à Home e dependências existentes.
- [x] Catálogos, variantes de foto e modos de build identificados. Rota e porta de prévia já registradas.

## Plano de verificação

| Critério | Verificação |
| --- | --- |
| CA-01 | Testar destaque, ordem e destinos dos resultados no React e no HTML estático. |
| CA-02 | Conferir texto com período, aviso de revisão e acesso a Projetos sociais. |
| CA-03 | Testar omissão dos blocos e dos links públicos e disponibilidade das rotas em cada build. |
| CA-04 | Conferir a ausência do exemplo e do link de Trajetórias na Home dos dois builds. |
| CA-05 | Executar Playwright em mobile e desktop, com e sem JavaScript. Conferir foto, foco, alvos e ausência de rolagem horizontal. |

## Handoff — 2026-12-04 — TASK-039

```yaml
task: TASK-039
spec: SPEC-036
from: engenharia e design
to: Elessandro / EPMDEVTECH
state: parcial
```

| Item | Registro |
| --- | --- |
| Feito | Composição da T05 implementada na Home e validada em mobile e desktop nos dois builds. [Evidências](../reviews/REV-037-autoridade-esportiva-home.md) |
| Pendente | Parecer G5 de design e código para a prévia. |
| Decisões | Título estadual de 2025 no destaque, dois resultados na sequência e fotografia de comemoração identificada como acervo. Resumo social datado com o número de inscritos atribuído à fonte de junho de 2024. |
| Dependências editoriais | Aceite dos registros para publicação, confirmação de dados atuais do projeto e de perfis reais. |
| Próximo passo | Registrar o parecer G5 da implementação local. |
| Arquivos tocados | Composição da Home, seleção da página inicial, testes direcionados e documentação SDD. |
