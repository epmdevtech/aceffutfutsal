# REV-023 — Indicadores institucionais da Aceffut

- [SPEC-022](../specs/SPEC-022-indicadores-institucionais.md)
- [TASK-025](../tasks/TASK-025-indicadores-institucionais.md)
- [DESIGN-021](../specs/DESIGN-021-indicadores-institucionais.md)
- G5 aprovado por Elessandro / EPMDEVTECH em 2026-12-03.

## Escopo

A [prévia de Sobre](http://localhost:5219/sobre#indicadores) mostra dois registros históricos, com valor, período, escopo e fonte. A seção exibe um aviso de revisão editorial. O build público só incorpora registros autorizados para publicação.

## Evidências de QA

- A suíte Playwright verifica a ordem, os textos, as datas, os destinos dos links, o foco, a página com JavaScript desativado e a seleção do build público.
- Playwright passou em 10 casos no build público e 10 na prévia. TypeScript, lint, Prettier, auditoria de design e 51 testes Vitest passaram.
- A inspeção de 10 arquivos públicos HTML e JavaScript confirmou a ausência dos dois registros e das URLs de suas fontes. O HTML de Sobre na prévia contém os dois períodos e os respectivos números.
- A seção foi conferida em 320, 390, 768, 1440 e 1920 px. O contraste mínimo medido foi de 7,85:1 e as cinco larguras ficaram sem overflow horizontal.
- Registros e capturas locais em `.sdd/evidencias/indicadores/`.
- A avaliação com leitor de tela específico fica para a revisão G5.

## Aceite de 2026-12-03

Elessandro / EPMDEVTECH aprovou em conversa o escopo apresentado para a revisão do candidato local 1.0.0. Aceite da implementação local nos dois modos. Os indicadores em revisão permanecem restritos à prévia. [Registro do lote](../.sdd/28-pareceres-candidato-publico.md) · [QA integrado](REV-033-regressao-integrada.md)
