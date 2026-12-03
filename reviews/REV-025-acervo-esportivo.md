# REV-025 — Acervo esportivo por temporada

- [SPEC-024](../specs/SPEC-024-acervo-esportivo.md)
- [TASK-027](../tasks/TASK-027-acervo-esportivo.md)
- [DESIGN-023](../specs/DESIGN-023-acervo-esportivo.md)
- G5 aprovado por Elessandro / EPMDEVTECH em 2026-12-03.

## Evidências de QA

- A [prévia local](http://localhost:5219/conquistas) apresenta o aviso editorial e os três resultados agrupados por temporada. O link em Notícias e o conteúdo pré-renderizado funcionam com JavaScript desativado.
- O build público local responde 404 em `/conquistas`. A inspeção confirmou a ausência da página gerada, do link em Notícias, da entrada no sitemap e dos três registros no HTML e no JavaScript públicos.
- Em um build isolado de teste, um registro marcado como publicado gerou a página estática, o link em Notícias e a entrada no sitemap. Os dois registros em revisão ficaram fora da página e do JavaScript desse build.
- Os 20 casos Playwright de Conquistas e Notícias passaram em cada build em cinco larguras. TypeScript, ESLint, Prettier, auditoria de design e 51 casos Vitest passaram.
- A inspeção visual em 320, 390, 768, 1440 e 1920 px confirmou o grid responsivo, o foco visível, alvos de pelo menos 44 px e a ausência de rolagem horizontal. O contraste mínimo dos textos foi 5,40:1 e o contorno de foco mediu 11,05:1 sobre o cartão. Capturas desktop e móvel e logs em `.sdd/evidencias/acervo/`.

### Revalidação do acesso local em 2026-12-03

O contêiner da prévia foi reconfigurado para escutar em `127.0.0.1:5219` e `[::1]:5219`, com reinício automático. O Chromium carregou os três resultados, o CSS e o JavaScript nos dois endereços e em `localhost:5219`. O percurso Home → Notícias → Conquistas e a recarga passaram. Evidência em `.sdd/evidencias/acervo/revalidacao-localhost.log`.

## Aceite de 2026-12-03

Elessandro / EPMDEVTECH aprovou em conversa o escopo apresentado para a revisão do candidato local 1.0.0. Aceite do acervo esportivo por temporada na prévia e de sua exclusão do build público enquanto os registros estiverem em revisão. [Registro do lote](../.sdd/28-pareceres-candidato-publico.md) · [QA integrado](REV-033-regressao-integrada.md)
