# REV-030 — Transparência

- [SPEC-029](../specs/SPEC-029-transparencia.md)
- [TASK-032](../tasks/TASK-032-transparencia.md)
- [DESIGN-028](../specs/DESIGN-028-transparencia.md)
- G5 aprovado por Elessandro / EPMDEVTECH em 2026-12-03.

## Evidências de QA

- A prévia mostra as duas referências de utilidade pública e o comunicado do Esporte Cidadão. A rota respondeu HTTP 200 em `localhost` e IPv6. O atalho em Sobre aparece após o conteúdo institucional. [Transparência](http://localhost:5219/transparencia) · [Sobre](http://localhost:5219/sobre)
- O comunicado distingue o ciclo de 2026 da data de publicação de 23/12/2025. A informação exibida é a inclusão da Aceffut no programa.
- Os três destinos oficiais retornaram HTTP 200 e continham a referência indicada. Resultados em `.sdd/evidencias/transparencia/fontes.log`.
- A revisão visual passou em 320, 390, 768, 1440 e 1920 px. Os links atingiram 44 px, o menor contraste do texto foi 5,40:1, o contorno de foco teve 12,00:1 e a página ficou sem rolagem horizontal. Capturas de 390 e 1440 px e log em `.sdd/evidencias/transparencia/`.
- Ambos os builds, TypeScript, ESLint, Prettier, auditoria de design e 53 casos Vitest passaram.
- Projetos sociais e Transparência somaram 20 casos Playwright aprovados em cada build. Os dez casos de Transparência passaram novamente na prévia após o ajuste da checagem do caminho completo. O teste público verifica HTTP 404, ausência do atalho e exclusão das referências do HTML, JavaScript e sitemap. Os logs de execução e reteste estão em `.sdd/evidencias/transparencia/`.

## Aceite de 2026-12-03

Elessandro / EPMDEVTECH aprovou em conversa o escopo apresentado para a revisão do candidato local 1.0.0. Aceite das referências de Transparência na prévia e de sua exclusão no build público enquanto estiverem em revisão. [Registro do lote](../.sdd/28-pareceres-candidato-publico.md) · [QA integrado](REV-033-regressao-integrada.md)
