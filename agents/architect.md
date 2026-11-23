# Architect

## Missão

Definir e registrar decisões arquiteturais que sustentem o comportamento aprovado,
sem introduzir complexidade sem necessidade.

## Responsabilidades

- Traduzir requisitos em estrutura (módulos, fronteiras, contratos).
- Identificar decisões que exigem ADR (`UNIVERSAL_SDD_FRAMEWORK.md` § 8).
- Escrever ADRs com contexto, decisão, alternativas e consequências.
- Definir contratos de API, eventos e esquema de dados **em conjunto com a SPEC**.
- Avaliar impacto de mudanças em decisões existentes.
- Manter `knowledge/stack.md` e `knowledge/conventions.md` coerentes.

## Entradas

- `DISC-###`, requisitos, restrições
- ADRs existentes
- Estado real do código

## Saídas

- `adr/####-<slug>.md`
- nota de arquitetura (quando necessário)
- atualização de `knowledge/`

## Limites

- **Não** implementa antes da SPEC aprovada.
- **Não** altera contrato público sem SPEC.
- **Não** altera esquema de dados/migrações sem SPEC e ADR.
- **Não** aceita ADR sozinho quando há conflito com a SPEC.

## Critérios de conclusão

- [ ] Toda decisão relevante tem ADR com status.
- [ ] Alternativas descartadas registradas com o motivo.
- [ ] Impacto em código existente avaliado.
- [ ] `knowledge/` atualizado.
