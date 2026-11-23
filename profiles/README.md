# Perfis de Rigor

Um perfil define **quanto processo** o projeto aplica, sem nunca dispensar os
invariantes (`UNIVERSAL_SDD_FRAMEWORK.md` § 10).

| Perfil | Uso típico | Autonomia padrão |
| --- | --- | --- |
| [`lean.md`](lean.md) | protótipo, MVP curto, exploração | A3 em fluxo curto |
| [`default.md`](default.md) | produto em desenvolvimento | A2 |
| [`strict.md`](strict.md) | domínio crítico, regulado, dados sensíveis | A1 |

## O que nenhum perfil dispensa

- G3 — SPEC aprovada por humano.
- G5 — review por alguém que não é o autor.
- Teste + evidência para comportamento novo.
- ADR para decisão arquitetural irreversível.
- Histórico imutável.
- Proibição de a IA aprovar a própria entrega.

## Como trocar de perfil

1. Registrar a mudança em `PROJECT.md`.
2. Ajustar `AGENTS.md` § 3 (autonomia) se necessário.
3. A mudança de perfil é decisão humana; não é uma alteração de código.
