# REV-021 — História institucional da Aceffut

- [SPEC-020](../specs/SPEC-020-historia-institucional.md)
- [TASK-023](../tasks/TASK-023-historia-institucional.md)
- [DESIGN-019](../specs/DESIGN-019-historia-institucional.md)
- G5 aprovado por Elessandro / EPMDEVTECH em 2026-12-03.

## Escopo

A [cronologia local](http://localhost:5219/sobre#historia) apresenta os três marcos aprovados para a prévia, com datas, fonte de cada registro e aviso editorial. A liberação pública depende de aceite editorial específico.

## Evidências

- `pnpm build` e `pnpm build:prototype` passaram. A inspeção de dez arquivos HTML e JavaScript públicos confirmou a ausência dos três registros e das respectivas referências.
- `pnpm typecheck`, `pnpm lint`, `pnpm format:check` e `pnpm audit:design` passaram. Vitest passou com 51 testes.
- Na prévia, cinco projetos Playwright confirmaram a ordem e a precisão das datas, os títulos e o foco por teclado nos três links. Os mesmos três títulos foram encontrados com JavaScript desativado.
- No contêiner do build público, a suíte focada passou em 11 casos, incluindo a ausência da cronologia e a regressão do enquadramento das fotos institucionais. Os nove casos restantes ficaram fora da seleção por modo e largura.
- O localhost foi conferido em 320, 390, 768, 1440 e 1920 px sem overflow. Capturas de celular e desktop e logs locais ficam em `.sdd/evidencias/historia/`.

O teste com leitor de tela específico fica em revisão humana. A verificação automatizada cobriu a semântica da região, da lista, dos títulos e dos links.

## Liberação editorial dos três marcos

- O aceite de 2026-12-02 foi aplicado ao [build público local](http://127.0.0.2:5219/sobre#historia). O bloco HTML da cronologia é idêntico nos dois modos, com três datas e três links de fonte.
- Cinco testes Playwright passaram no build público e cinco na prévia. Cada teste cobre acesso direto, ordem, foco, ausência do aviso de revisão e leitura com JavaScript desativado.
- Os 51 testes Vitest, TypeScript, lint, Prettier e auditoria de design passaram. Evidências locais em `.sdd/evidencias/historia/`.

## Aceite de 2026-12-03

Elessandro / EPMDEVTECH aprovou em conversa o escopo apresentado para a revisão do candidato local 1.0.0. Aceite da implementação da história institucional com os três marcos que já tinham liberação editorial para o build público. [Registro do lote](../.sdd/28-pareceres-candidato-publico.md) · [QA integrado](REV-033-regressao-integrada.md)
