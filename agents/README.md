# Catálogo de Papéis

Cada arquivo descreve **missão, responsabilidades, entradas, saídas, limites e
critérios de conclusão** de um papel. O executor pode ser humano ou IA.

| Papel | Arquivo | Aprova |
| --- | --- | --- |
| Orchestrator / Tech Lead | [`orchestrator.md`](orchestrator.md) | — |
| Product Discovery | [`product-discovery.md`](product-discovery.md) | G1 (humano) |
| Architect | [`architect.md`](architect.md) | — |
| UX/UI Designer | [`ux-ui-designer.md`](ux-ui-designer.md) | G2 (humano) |
| Spec Writer | [`spec-writer.md`](spec-writer.md) | — |
| Implementer | [`implementer.md`](implementer.md) | — |
| QA Engineer | [`qa-engineer.md`](qa-engineer.md) | — |
| Reviewer | [`reviewer.md`](reviewer.md) | G5 |
| Documenter / Release | [`documenter.md`](documenter.md) | G6 (humano) |

---

## Regras comuns a todos os papéis

1. Ler `AGENTS.md` e `PROJECT.md` antes de agir.
2. Não aprovar a própria entrega (R12).
3. Não sair do escopo da TASK (R2).
4. Registrar evidência do que produziu (R6).
5. Deixar handoff ao encerrar (R5 / `templates/handoff.md`).
6. Não commitar/pushar sem pedido explícito (R9).
7. Escalar decisões de negócio, segurança e contrato para humano.

---

## Matriz de combinações

| Combinação | Permitida |
| --- | --- |
| Spec Writer + Implementer | sim (autor não aprova SPEC) |
| Implementer + QA | com cautela (exige reviewer independente) |
| Implementer + Reviewer (mesma entrega) | não |
| Designer + Design Review (mesma entrega) | não |
| Qualquer papel de IA + aprovação | **nunca** |

Detalhes em [`docs/agents.md`](../docs/agents.md).
