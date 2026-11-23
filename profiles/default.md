# Perfil: Default

Perfil padrão do projeto. Equilíbrio entre rigor e velocidade para produto em
desenvolvimento ativo.

## Gates

| Gate | Exigência |
| --- | --- |
| G0 Contexto | sempre |
| G1 Discovery | recomendado; obrigatório para interface/produto |
| G2 Design | **obrigatório** quando houver interface |
| G3 SPEC | **obrigatório**, aprovação humana |
| G4 QA | obrigatório, com evidências |
| G5 Review | **obrigatório**, design + código |
| G6 Release | obrigatório |

## Autonomia

- Padrão: **A2** (autônomo no escopo da TASK).
- A IA implementa, testa e documenta dentro do escopo.
- A IA **não** aprova, não faz merge, não muda escopo.

## Obrigações

- SPEC com critérios de aceite numerados e verificáveis.
- TASK com escopo fechado e plano de verificação.
- Testes automatizados para o comportamento novo.
- Acessibilidade validada quando interface.
- `PROJECT.md` e `knowledge/` atualizados na entrega.
- ADR para decisões arquiteturais conforme `UNIVERSAL_SDD_FRAMEWORK.md` § 8.

## Exceções

Toda exceção de gate é registrada na TASK com justificativa, risco aceito por
humano, data e plano de regularização. G3 e G5 não admitem exceção.

## Indicadores de alerta

- Muitas exceções registradas → perfil errado ou escopo mal definido.
- SPECs grandes demais → dividir por mudança.
- Reviews atrasando entrega → revisar tamanho das TASKs.
