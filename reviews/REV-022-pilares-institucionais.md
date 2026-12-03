# REV-022 — Pilares institucionais da Aceffut

- [SPEC-021](../specs/SPEC-021-pilares-institucionais.md)
- [TASK-024](../tasks/TASK-024-pilares-institucionais.md)
- [DESIGN-020](../specs/DESIGN-020-pilares-institucionais.md)
- G5 aprovado por Elessandro / EPMDEVTECH em 2026-12-03.

## Escopo

Em `/sobre#pilares`, a seção reúne Formação integral, Integração familiar e Esporte e comunidade. O título é H2, e cada pilar tem H3 e descrição aprovada. O grid segue a ordem de leitura em uma coluna no celular e três a partir de 768 px.

## Evidências

- Builds público e `prototype` gerados com a mesma seção.
- A suíte focada cobre os títulos e textos com JavaScript ligado e desligado, o grid, a ordem após a cronologia e os links para Formação, Notícias e Galeria. A regressão da cronologia confere os três marcos e o foco nos links de fonte.
- Playwright registrou 10 testes aprovados no build público e 10 na prévia. TypeScript, lint, Prettier, auditoria de design e 51 testes Vitest passaram.
- A seção foi inspecionada em 320, 390, 768, 1440 e 1920 px. O texto dos pilares teve relação de contraste de 7,85:1. Nenhuma largura apresentou overflow horizontal.
- As capturas e os registros ficam em `.sdd/evidencias/pilares/`. A aprovação humana inclui revisão de leitura com tecnologia assistiva.

## Aceite de 2026-12-03

Elessandro / EPMDEVTECH aprovou em conversa o escopo apresentado para a revisão do candidato local 1.0.0. Aceite da implementação dos pilares no recorte local apresentado. [Registro do lote](../.sdd/28-pareceres-candidato-publico.md) · [QA integrado](REV-033-regressao-integrada.md)
