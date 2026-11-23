# ADR-0001 — Adotar o Universal SDD como processo de desenvolvimento

```yaml
id: ADR-0001
title: Adotar o Universal SDD como processo de desenvolvimento
status: accepted
date: 2026-11-23
deciders: [EPMDEVTECH]
supersedes: null
superseded_by: null
```

---

## 1. Contexto

O projeto `aceffutfutsal` está sendo iniciado em um repositório vazio. Trabalho
com agentes de IA tende a acelerar entregas, mas sem um processo explícito produz:

- expansão de escopo;
- requisitos inventados;
- documentação inconsistente;
- perda de contexto entre sessões;
- dificuldade de revisar decisões.

Antes de qualquer decisão de stack ou implementação, é necessário estabelecer
**como** o projeto será conduzido: quais artefatos existem, quem aprova o quê e
como uma mudança é provada.

## 2. Decisão

Adotar o **Universal SDD (Spec-Driven Development)** como processo de
desenvolvimento do projeto, com:

- SPEC aprovada por humano como pré-requisito de implementação;
- `PROJECT.md` como estado canônico;
- code + evidências de QA como prova de comportamento;
- gates G0–G6 em [`standards/quality-gates.md`](../standards/quality-gates.md);
- perfil de rigor padrão `default` ([`profiles/default.md`](../profiles/default.md));
- protocolo operacional em [`AGENTS.md`](../AGENTS.md).

## 3. Alternativas consideradas

| Alternativa | Prós | Contras | Descartada por |
| --- | --- | --- | --- |
| Desenvolvimento sem processo formal | velocidade inicial | escopo e contexto incontroláveis | risco alto com agentes de IA |
| Kanban/issues apenas | simplicidade | não define verdade canônica nem gates | lacuna de rastreabilidade |
| Metodologia interna própria | aderência ao time | custo de definição e evolução | framework aberto já cobre o necessário |

## 4. Consequências

**Positivas:**

- Rastreabilidade de requisito → implementação → prova.
- Comportamento previsível de agentes de IA.
- Contexto preservado entre sessões.

**Negativas / custos:**

- Cerimônia adicional por mudança.
- Necessidade de manter documentação atualizada.
- Curva de aprendizado do processo.

**Riscos:**

- Processo virar burocracia → mitigado por perfis de rigor.
- Documentos ficarem desatualizados → mitigado por R13 e DoD.
- Aprovação humana virar gargalo → mitigado por TASKs pequenas.

## 5. Impacto

| Área | Impacto |
| --- | --- |
| Código | nenhum código de aplicação nesta decisão |
| Dados | nenhum |
| Contratos | nenhum |
| Operação | novo fluxo de trabalho |
| Documentação | estrutura completa do framework criada |

## 6. Referências

- [`UNIVERSAL_SDD_FRAMEWORK.md`](../UNIVERSAL_SDD_FRAMEWORK.md)
- [`AGENTS.md`](../AGENTS.md)
- [`standards/quality-gates.md`](../standards/quality-gates.md)
- [`workflows/feature.md`](../workflows/feature.md)
