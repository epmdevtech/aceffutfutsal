# DESIGN-004 — Composição da vitrine de apoiadores

```yaml
id: DESIGN-004
status: approved
owner: EPMDEVTECH
discovery: DISC-004
related: [SPEC-004, TASK-007]
created: 2026-11-24
level: AA
```

## Composição

Uma superfície sólida ocupa a largura da seção. O título central “Apoiadores da ACEFF” e o escudo oficial interrompem discretamente a moldura superior e inferior. A moldura de 1 px tem cantos suaves e pode ser simplificada a 320 px. O CTA fica abaixo do escudo, sobre a mesma superfície.

A versão aprovada usa `Surface #F7F5F5`, título e CTA em bordô e moldura neutra, com os tokens do projeto. G2 aprovado por Elessandro / EPMDEVTECH em 2026-11-24.

## Marcas e estados

- Marcas com vínculos confirmados e artes aprovadas aparecem com peso equivalente e proporções preservadas. O reconhecimento institucional acompanha esse estado.
- Itens reais em linhas centralizadas, com 2 por linha no mobile, 3 a 4 no tablet e 5 no desktop. Com 14 marcas, a distribuição desktop é 5/5/4. O espaçamento é contínuo, sem divisórias internas. A última linha centraliza os itens existentes.
- A demonstração opt-in aceita somente artes reais legitimamente disponíveis para esse uso. O único aviso proposto é “Demonstração para aprovação institucional”.
- Na ausência de marcas elegíveis, título, escudo e captação mantêm a composição. O espaço reservado às marcas acompanha o conteúdo disponível.
- A captação usa “Sua marca também pode apoiar o futsal.”, a descrição do briefing e “Seja um apoiador”, com destino `#matricula`.

## Acessibilidade

Usar semântica de seção e lista, nomes acessíveis para links de marcas, foco visível sobre a superfície selecionada, moldura decorativa ignorada por leitores de tela e contraste AA para textos e controles. Validar as oito larguras previstas na SPEC.
