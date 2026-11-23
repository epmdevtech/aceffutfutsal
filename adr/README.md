# ADRs — Architectural Decision Records

Registro imutável de decisões arquiteturais.

```
adr/####-<slug>.md
```

## Regras

1. Uma ADR por decisão.
2. ADRs são **imutáveis**: correção ou mudança gera nova ADR que referencia a anterior.
3. Toda ADR tem: contexto, decisão, alternativas, consequências e status.
4. Quando criar: ver `UNIVERSAL_SDD_FRAMEWORK.md` § 8.
5. Numeração sequencial de 4 dígitos, sem reaproveitar número.

## Estados

```
proposed → accepted → deprecated → superseded
```

## Template

[`templates/adr.md`](../templates/adr.md)

## Índice

| ID | Título | Status | Data |
| --- | --- | --- | --- |
| [0001](0001-adotar-universal-sdd.md) | Adotar o Universal SDD como processo de desenvolvimento | accepted | 2026-11-23 |
