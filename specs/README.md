# Specs

Especificações de mudança. Cada SPEC vive em um arquivo:

```
specs/SPEC-###-<slug>.md
```

| Prefixo | Uso |
| --- | --- |
| `DISC-###` | discovery de produto/UX |
| `DESIGN-###` | design de interface |
| `SPEC-###` | especificação técnica e funcional |

## Regras

1. Toda SPEC começa em `draft`.
2. Implementação só depois de `status: approved` com aprovador humano.
3. Toda SPEC tem critérios de aceite numerados (`CA-01`, `CA-02`...).
4. Alteração de comportamento aprovado = nova versão; a anterior vira `superseded`.
5. Nunca apagar uma SPEC.

## Ciclo de vida

```
draft → in-review → approved → implemented → verified → superseded | withdrawn
```

## Template

[`templates/spec.md`](../templates/spec.md)

## Índice

| ID | Título | Status | Aprovador | Data |
| --- | --- | --- | --- | --- |
| — | — | — | — | — |
