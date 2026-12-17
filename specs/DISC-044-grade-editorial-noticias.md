# DISC-044 — Grade editorial de Notícias da Aceffut

```yaml
id: DISC-044
title: Grade editorial de Notícias da Aceffut
status: approved
owner: EPMDEVTECH
approved_at: 2026-12-16
related: [DESIGN-045, SPEC-049]
created: 2026-12-16
```

## Público e problema

Pais, responsáveis, atletas e visitantes chegam a `/noticias` para encontrar matérias sobre formação, competições e conquistas. A página atual dedica a primeira dobra mobile a um cabeçalho centralizado e a um painel alto de busca e categorias. A matéria pública aparece como destaque avulso com a capa vertical. A versão sem JavaScript apresenta outro layout e omite a capa dessa matéria. O diagnóstico inclui a [auditoria e as capturas](../docs/audits/news-editorial/README.md).

## Referência e arquitetura

A captura de referência enviada pelo responsável mostra H1 alinhado à esquerda, descrição curta, divisor dourado com recorte e três cards de fotografia, metadados e texto. O briefing descreve também o comportamento responsivo e as interações do BlogSection. A captura orienta a composição. O checkout usa React 19, Vite 6, Tailwind 4 e geração estática em build time. O fluxo editorial usa Markdown com frontmatter validado por Zod. A adaptação proposta usa essa stack conforme o [ADR-0002](../adr/0002-stack-frontend-ssg.md).

## Proposta para G1

- Unificar a listagem em uma grade editorial de uma, duas ou três colunas, com o mesmo componente de card no HTML inicial e no React.
- Antecipar as matérias com cabeçalho compacto e filtros em uma faixa discreta. Preservar a busca, as categorias, a contagem, a limpeza e os estados vazios.
- Dar protagonismo às capas reais em caixas 16:9 com enquadramento verificado. As duas notas da prévia que usam o escudo como capa conservam a marca como fallback institucional, com o aviso de revisão e sem data de publicação inventada.
- Manter a elegibilidade editorial, as URLs, os metadados, o acesso a Conquistas quando disponível e a âncora Aceffut na mídia. O cabeçalho e o rodapé globais permanecem como moldura compartilhada da página.
- Usar o sistema de movimento vigente para Imprensa e resumos secundários elegíveis. Capas, links, controles e resultados de filtros permanecem imediatos conforme a [SPEC-046](SPEC-046-expansao-scroll-reveal.md).

## Hipóteses e restrições

- A grade uniforme e a faixa compacta de filtros devem antecipar a leitura no celular. Comparar as mesmas larguras antes e depois.
- O catálogo observado tem uma publicação pública, duas notas em revisão na prévia e três rascunhos. As colunas livres com volume reduzido fazem parte da composição. Validar o crescimento com casos isolados de teste, sem criar matérias no catálogo.
- Um recorte de 16:9 da capa pública vertical requer conferir rostos e contexto. Uma variante responsiva precisa derivar da foto autorizada e conservar o alt real.
- Escopo restrito à listagem de Notícias. Migração para Astro, alteração de artigos, publicação de rascunhos, paginação e mudanças na navegação global ficam fora da proposta.

## Sucesso verificável

Leitores encontram e abrem a matéria real com teclado, toque e sem JavaScript. Os três modos de grade são verificáveis, inclusive com catálogo reduzido. O HTML inicial entrega a mesma composição e os mesmos destinos elegíveis, com SEO e a âncora de imprensa preservados. As verificações incluem as seis larguras solicitadas, captura visual, contraste, movimento reduzido e comparação de desempenho em condições equivalentes.

## Aprovação (G1)

Elessandro / EPMDEVTECH aprovou o discovery em 16/12/2026 em resposta à submissão do G1. O [design](DESIGN-045-grade-editorial-noticias.md) segue para avaliação no G2.
