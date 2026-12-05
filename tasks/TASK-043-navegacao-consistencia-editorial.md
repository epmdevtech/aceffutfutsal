# TASK-043 — Navegação global e consistência editorial

```yaml
id: TASK-043
title: Navegação global e consistência editorial
status: done
owner: EPMDEVTECH
spec: SPEC-040
profile: default
created: 2026-12-04
updated: 2026-12-05
```

Ajustar os destinos do cabeçalho e do rodapé e editar as redundâncias identificadas nas superfícies de navegação. [SPEC-040](../specs/SPEC-040-navegacao-consistencia-editorial.md)

## Definition of Ready

- [x] Discovery, design AA e SPEC aprovados por Elessandro / EPMDEVTECH em 2026-12-04.
- [x] Ocorrências da auditoria confirmadas no código. Rotas, catálogos e controles existentes identificados.
- [x] Critérios verificáveis nos builds público e de prévia, com porta estrita registrada.

## Plano de verificação

| Critério | Verificação |
| --- | --- |
| CA-01 | Conferir lista e ordem dos destinos no header desktop e mobile. Navegar até Conquistas na prévia e verificar omissão no público. |
| CA-02 | Testar página atual, seção atual em Notícias, skip link, foco, Escape e histórico. |
| CA-03 | Conferir grupos do rodapé, destinos, aviso de prévia, crédito e disponibilidade de Transparência no HTML e no navegador. |
| CA-04 | Conferir títulos, termos e contexto dos CTAs em Sobre, Formação, Home, Notícias e FAQ. |
| CA-05 | Validar as superfícies relacionadas entre 320 e 1920 px, incluindo o breakpoint da navegação, contraste e teclado. |

A verificação do acervo público considera a autorização da SPEC-039 para a fonte de Toledo em Apoiadores. O teste verifica a exclusão dos identificadores e das fontes dos registros ainda restritos.

## Handoff — 2026-12-04 — TASK-043

```yaml
task: TASK-043
spec: SPEC-040
from: engenharia e design
to: Elessandro / EPMDEVTECH
state: concluída
```

| Item | Registro |
| --- | --- |
| Feito | Header com rotas elegíveis, rodapé reorganizado e repetições revisadas em Sobre, Formação, FAQ e links de Conquistas. [QA](../reviews/REV-041-navegacao-consistencia-editorial.md) |
| Decisões | “Ver polos e rotas” abre o mapa e os endereços em Matrículas. Transparência e Conquistas seguem a publicação de seus catálogos. |
| Aceite | Elessandro / EPMDEVTECH aprovou o G5 em 2026-12-05 para `6a1d22d`. [Parecer](../reviews/REV-041-navegacao-consistencia-editorial.md#parecer-g5) |
| Riscos e decisões abertas | O acesso público a Conquistas e Transparência depende do aceite dos respectivos registros. |
| Arquivos tocados | Navegação e composição compartilhadas, header, footer, textos auditados, estilos relacionados, testes e registros SDD. |
