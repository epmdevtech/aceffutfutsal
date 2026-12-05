# SPEC-042 — Regressão técnica do refinamento

```yaml
id: SPEC-042
owner: EPMDEVTECH
created: 2026-12-05
status: verified
approved_at: 2026-12-05
approvers: [Elessandro / EPMDEVTECH]
adrs: [ADR-0002]
tasks: [TASK-045]
```

A T11 verifica SEO, acessibilidade e desempenho dos builds público e `prototype` após o refinamento. A [SPEC-030](SPEC-030-host-canonico-metadados.md) estabelece uma meta description por página e paridade entre o HTML estático e o React. A inspeção reproduziu duas descriptions nas rotas válidas, incluindo a descrição genérica do template. A falha também ocorre no build anterior ao refinamento. A página 404 estática retém a descrição genérica apesar da tentativa de removê-la.

## Escopo aprovado

Corrigir a substituição e a remoção da meta description no gerador estático. A correção cobre o HTML público e todas as prévias que compartilham o gerador. Preservar os textos editoriais existentes, a política de rastreamento e os metadados das rotas. A proposta envolve somente o `<head>` do HTML e a verificação automatizada. O trabalho usa o gerador, a stack e a porta já adotados pelo projeto.

## Critérios de aceite

| ID | Resultado verificável |
| --- | --- |
| CA-01 | Cada rota válida dos builds público e `prototype` tem uma única meta description no HTML inicial, com o texto específico usado na resolução de metadados no React. A 404 não recebe a descrição genérica. |
| CA-02 | Titles, canonicals, JSON-LD, links internos e hierarquia de headings das rotas verificadas preservam os valores e destinos previstos. O sitemap público contém as rotas elegíveis. Na prévia, o sitemap continua vazio, todas as páginas enviam `noindex, nofollow` e o `robots.txt` preserva `Disallow: /`. |
| CA-03 | Validação dirigida de teclado, foco, menu, FAQ, semântica, imagens, contraste e movimento reduzido registra os cenários e resultados com referência à WCAG 2.2 AA. |
| CA-04 | Registrar LCP, CLS e os dados de interação efetivamente coletados, com perfil, número de amostras e limitações. Comparar LCP e CLS com 2,5 s e 0,1. Usar 200 ms como referência de interação e distinguir o laboratório do INP de campo. |

## Aprovação

Elessandro / EPMDEVTECH aprovou o G3 em 2026-12-05 para corrigir a meta description do SSG e validar os dois builds. Na mesma data, aprovou o G5 para `d426a3f` e as evidências da [REV-043](../reviews/REV-043-regressao-tecnica-refinamento.md#parecer-g5).
