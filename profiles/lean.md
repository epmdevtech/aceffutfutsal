# Perfil: Lean

Para protótipos, exploração e MVPs curtos, onde aprender rápido importa mais que
cerimônia — mas sem perder rastreabilidade.

## Gates

| Gate | Exigência |
| --- | --- |
| G1 Discovery | opcional (recomendado se houver usuário externo) |
| G2 Design | opcional; obrigatório se houver interface pública |
| G3 SPEC | **obrigatório** |
| G4 QA | obrigatório (teste do caminho principal + evidência) |
| G5 Review | **obrigatório** |
| G6 Release | simplificado: checklist mínimo + responsável |

## Autonomia

- Padrão: **A3** (executa o fluxo curto até review).
- A IA pode implementar a TASK completa, escrever testes e atualizar docs.
- A IA continua **sem** aprovar SPEC, design ou release.

## Simplificações permitidas

- Discovery e design podem viver dentro da própria SPEC (seção anexa), desde que
  existam e sejam aprovados.
- ADR apenas para decisões irreversíveis (escolha de linguagem, banco, contrato).
- Um único revisor para design + código, se não for o autor.

## Nunca permitido

- Pular G3 ou G5.
- Implementar comportamento novo sem critério de aceite.
- Commitar segredo ou dado real.
- Refatoração ampla misturada com feature.

## Saída do perfil

Quando o protótipo virar produto, migrar para `default.md` e registrar a mudança
em `PROJECT.md`.
