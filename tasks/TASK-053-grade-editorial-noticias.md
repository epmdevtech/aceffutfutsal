# TASK-053 — Implementar e verificar a grade editorial de Notícias

```yaml
id: TASK-053
title: Implementar e verificar a grade editorial de Notícias
spec: SPEC-049
status: in-progress
owner: EPMDEVTECH
profile: default
created: 2026-12-16
```

## Objetivo e escopo

Adaptar a listagem de Notícias à composição da referência, usando a fonte editorial e o gerador estático atuais. Escopo proposto em `src/features/blog/BlogListPage.tsx`, no card compartilhado, nos estilos da rota, no trecho de listagem de `scripts/generate-pages.ts` e nos testes afetados. Preservar `PressCoverage`, os detalhes das matérias e a infraestrutura de publicação.

## Execução e verificação

1. Confirmar G1, G2 e G3 e converter os critérios da SPEC-049 em verificações representativas.
2. Compartilhar lista e cards entre cliente e SSG. Adotar o cabeçalho, a grade, as capas e a faixa de filtros aprovados.
3. Verificar os CA-01 a CA-03 com screenshots, catálogo reduzido e ampliado em teste, Playwright, teclado, zoom e movimento reduzido.
4. Verificar os CA-04 a CA-06 nos builds público e de prévia. Conferir a âncora, a descoberta das matérias, os metadados, os recursos, as verificações estáticas e o detector.
5. Anexar a comparação, atualizar documentação afetada e encaminhar o candidato ao G5.

## Handoff

- **Estado.** G1, G2 e G3 aprovados por Elessandro / EPMDEVTECH em 16/12/2026. Implementação e QA local registradas na REV-050. G5 pendente.
- **Feito.** Auditoria da rota, inventário de seis entradas Markdown, capturas nos modos público e prévia e verificação inicial de busca, filtros e detalhes. Estudo visual do G2 com os catálogos reais e as grades de uma, duas e três colunas. [Evidências](../docs/audits/news-editorial/README.md) · [Estudo](../specs/DESIGN-045-grade-editorial-noticias.md#estudo-visual-para-g2)
- **Decisões.** O DESIGN-045 aprova a grade responsiva, os filtros compactos e o recorte proposto para a foto pública. A SPEC-049 mantém React/Vite/SSG conforme ADR-0002 e o contrato de movimento da SPEC-046.
- **Verificação.** Builds público e de prévia, 68 testes unitários, 79 execuções Playwright do recorte, 10 retestes após o ajuste tipográfico, Impeccable, Orca, zoom e comparação de desempenho. [REV-050](../reviews/REV-050-grade-editorial-noticias.md)
- **Próximo passo.** Encaminhar o candidato à revisão G5. O catálogo público de uma matéria e a prévia de três matérias foram validados, com os avisos globais preexistentes do Impeccable registrados.
- **Prévia funcional.** [Localhost](http://localhost:5219/noticias). O build público substituiu o estudo estático no contêiner local.
- **Arquivos tocados.** Listagem, card, CSS editorial, integração SSG, preparação de dados e imagens, testes, documentação SDD e evidências em `docs/audits/news-editorial/`.
