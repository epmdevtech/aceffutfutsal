# UNIVERSAL_SDD_FRAMEWORK.md — Definição Normativa do Núcleo

| Campo | Valor |
| --- | --- |
| Documento | Definição normativa do Universal SDD |
| Versão | `0.1.0` |
| Status | Em desenvolvimento ativo (API documental instável até 1.0) |
| Autoridade | Normativa — prevalece sobre `docs/` e `standards/` |
| Complementado por | [`AGENTS.md`](AGENTS.md) (protocolo operacional) e [`standards/`](standards/quality-gates.md) (critérios) |

As palavras-chave **DEVE**, **NÃO DEVE**, **PODE** e **RECOMENDADO** são usadas em
sentido normativo.

---

## 1. Escopo

Este documento define os conceitos, artefatos, estados, estados de artefato,
gates e invariantes do Universal SDD. Ele **não** define:

- tecnologia, arquitetura ou stack de um projeto específico;
- ferramenta de IA ou editor utilizada;
- conteúdo de produto de um projeto específico.

Esses itens são registrados em `PROJECT.md`, `adr/` e `knowledge/` de cada projeto.

---

## 2. Definições

| Termo | Definição |
| --- | --- |
| **SDD** | Spec-Driven Development: desenvolvimento orientado por especificações aprovadas. |
| **Discovery** | Investigação de problema, usuários, restrições e objetivos **antes** da solução. |
| **Design** | Definição de interface e experiência (fluxos, estados, componentes) antes da implementação. |
| **SPEC** | Especificação técnica e funcional de uma mudança, com critérios de aceite verificáveis. |
| **TASK** | Unidade de execução derivada de uma SPEC, com escopo fechado. |
| **ADR** | Architectural Decision Record: registro imutável de uma decisão arquitetural. |
| **REV** | Revisão formal (design review ou code review) de uma entrega. |
| **Gate** | Ponto de controle com critérios objetivos de entrada/saída. |
| **Evidência** | Prova verificável de um resultado: teste, log, screenshot, gravação, checklist. |
| **Perfil** | Configuração de rigor do processo (`lean`, `default`, `strict`). |
| **Handoff** | Registro de continuidade entre sessões/agentes. |

---

## 3. Fontes de verdade

O framework reconhece **três fontes complementares**:

1. **SPEC aprovada** — comportamento desejado.
2. **`PROJECT.md`** — estado canônico do projeto.
3. **Código + evidências de QA** — comportamento implementado.

Regras:

- **DEVE** existir uma única SPEC vigente por escopo; versões anteriores ficam
  `superseded`.
- **NÃO DEVE** haver afirmação de estado no `PROJECT.md` sem evidência correspondente.
- **DEVE** haver rastreabilidade entre SPEC, TASK, implementação e review.
- Divergência **DEVE** ser classificada (§ 9) e tratada por tarefa, nunca corrigida
  silenciosamente.

---

## 4. Artefatos obrigatórios

| Artefato | Local | Formato | Obrigatório |
| --- | --- | --- | --- |
| `PROJECT.md` | raiz | Markdown | Sim |
| `AGENTS.md` | raiz | Markdown | Sim |
| SPEC | `specs/SPEC-###-<slug>.md` | template `templates/spec.md` | Sim, por mudança |
| TASK | `tasks/TASK-###-<slug>.md` | template `templates/task.md` | Sim, por execução |
| ADR | `adr/####-<slug>.md` | template `templates/adr.md` | Quando arquitetural (§ 8) |
| Review | `reviews/REV-###-<slug>.md` | template `templates/review.md` | Sim, quando houver código |
| Discovery | `specs/DISC-###-<slug>.md` | template `templates/discovery.md` | Quando houver interface/produto |
| Design | `specs/DESIGN-###-<slug>.md` | template `templates/design.md` | Quando houver interface |
| Test plan | anexo da TASK/SPEC | template `templates/test-plan.md` | Sim, quando houver código |
| Handoff | anexo da TASK ou `reviews/` | template `templates/handoff.md` | Sim, ao encerrar sessão |

### 4.1 Campos mínimos de uma SPEC

- `id`, `title`, `status`, `owner`, `approvers`, `created`, `updated`
- Contexto e problema
- Objetivo e não-objetivos
- Escopo e fora de escopo
- Requisitos funcionais (numerados `RF-01`...)
- Requisitos não funcionais (numerados `RNF-01`...)
- Critérios de aceite verificáveis (numerados `CA-01`...)
- Rastreabilidade (DISC/DESIGN/ADR)
- Riscos e dependências

Sem esses campos, a SPEC **NÃO DEVE** ser aprovada.

### 4.2 Campos mínimos de uma TASK

- `id`, `spec`, `status`, `owner`
- Objetivo da tarefa
- Escopo (arquivos/áreas)
- Passos de execução
- Critérios de aceite herdados da SPEC
- Plano de verificação
- Evidências
- Handoff

---

## 5. Ciclo de vida dos artefatos

### 5.1 SPEC

```
draft → in-review → approved → implemented → verified → superseded | withdrawn
```

| Estado | Significado | Quem promove |
| --- | --- | --- |
| `draft` | em elaboração, não vinculante | autor |
| `in-review` | pronta para aprovação | autor |
| `approved` | aprovada, autoriza TASK | **aprovador humano** |
| `implemented` | código entregue, QA em andamento | implementador |
| `verified` | QA e reviews concluídos | QA/revisor |
| `superseded` | substituída por nova versão | autor/aprovador |
| `withdrawn` | cancelada sem implementação | aprovador |

### 5.2 TASK

```
ready → in-progress → blocked → done | cancelled
```

Uma TASK só entra em `ready` quando o DoR (`AGENTS.md` § 6) estiver satisfeito.

### 5.3 ADR

`proposed → accepted → deprecated → superseded` — ADRs são **imutáveis**; correções
geram nova ADR que referencia a anterior.

---

## 6. Gates

| Gate | Nome | Entrada | Saída | Aprova |
| --- | --- | --- | --- | --- |
| G0 | Contexto | repo analisado | `PROJECT.md` + `knowledge/` atualizados | — |
| G1 | Discovery | problema/usuários/restrições | discovery revisado | humano (dono do produto) |
| G2 | Design | discovery aprovado | design + acessibilidade revisados | humano (design) |
| G3 | SPEC | design aprovado (se aplicável) | SPEC `approved` | **humano** |
| G4 | Implementação/QA | SPEC `approved` + TASK pronta | testes + evidências | — (verificação objetiva) |
| G5 | Review | QA concluído | design/code review aprovados | revisor |
| G6 | Release | reviews aprovados | checklist de release | humano |

Regras:

- **NÃO DEVE** existir código de interface antes de G2.
- **NÃO DEVE** existir implementação antes de G3.
- **NÃO DEVE** existir release antes de G5.
- Gates **PODEM** ser combinados apenas em projetos com perfil `lean` e mudança
  sem interface; a combinação **DEVE** ser registrada na TASK.

Critérios detalhados: [`standards/quality-gates.md`](standards/quality-gates.md).

---

## 7. Papéis

| Papel | Responsabilidade central | Pode aprovar |
| --- | --- | --- |
| Orchestrator / Tech Lead | coordena fluxo, mantém `PROJECT.md` | não (aprovação é humana) |
| Product Discovery | problema, usuários, escopo | G1 (humano) |
| Architect | arquitetura e ADRs | não |
| UX/UI Designer | design, design system, acessibilidade | G2 (humano) |
| Spec Writer | elabora SPEC | não |
| Implementer | código dentro da TASK | não |
| QA Engineer | testes e evidências | não |
| Reviewer | design review e code review | G5 |
| Documenter / Release | documentação e release | G6 (humano) |

Um agente de IA **PODE** desempenhar vários papéis, mas **NÃO PODE** aprovar a
própria entrega (ver `AGENTS.md` R12).

---

## 8. Critérios para ADR

Uma ADR **DEVE** ser criada quando a decisão:

- altera arquitetura, módulos ou fronteiras de responsabilidade;
- escolhe ou troca tecnologia, biblioteca relevante ou banco de dados;
- altera contrato público (API, evento, schema);
- impõe restrição duradoura ao time;
- reverte decisão anterior.

ADRs **DEVEM** registrar: contexto, decisão, alternativas consideradas, consequências
e status.

---

## 9. Classificação de divergências

| Divergência | Classificação | Tratamento |
| --- | --- | --- |
| Código ≠ SPEC | defeito | TASK de correção |
| SPEC ⊃ `PROJECT.md` | dívida documental | atualizar `PROJECT.md` com evidência |
| Pedido novo não previsto | mudança de escopo | nova SPEC + aprovação humana |
| ADR ≠ SPEC | conflito de decisão | escalar para humano |
| `knowledge/` ≠ código | dívida documental | atualizar `knowledge/` |

---

## 10. Invariantes

1. Nenhuma implementação sem SPEC `approved`.
2. Nenhuma SPEC sem critérios de aceite verificáveis.
3. Nenhuma TASK sem SPEC.
4. Nenhum review sem TASK e SPEC.
5. Nenhuma release sem reviews aprovados.
6. Nenhum histórico de SPEC/ADR/review apagado.
7. Nenhum segredo em artefato versionado.
8. Nenhuma decisão arquitetural sem ADR.
9. Nenhuma aprovação feita pela própria IA.
10. Todo artefato novo segue a convenção de IDs (`AGENTS.md` § 10).

---

## 11. Perfis de rigor

| Perfil | G1/Disc. | G2/Design | ADR obrigatória | Uso |
| --- | --- | --- | --- | --- |
| `lean` | opcional | opcional (se interface) | só decisões irreversíveis | protótipos, MVPs curtos |
| `default` | recomendado | obrigatório se interface | sim, para § 8 | padrão do projeto |
| `strict` | obrigatório | obrigatório | sim, para qualquer decisão relevante | ambientes regulados/críticos |

Nenhum perfil dispensa G3 (SPEC aprovada) nem G5 (review).

---

## 12. Conformidade

Um projeto está **em conformidade** com o Universal SDD quando:

- [ ] possui `PROJECT.md` atualizado e com evidências;
- [ ] possui `AGENTS.md` (ou equivalente apontando para ele);
- [ ] toda mudança entregue tem SPEC, TASK e review rastreáveis;
- [ ] nenhuma invariante (§ 10) foi violada;
- [ ] os gates aplicáveis ao perfil foram cumpridos.

A verificação de conformidade **PODE** ser manual ou automatizada (ver
[`ROADMAP.md`](ROADMAP.md)).

---

## 13. Versionamento do framework

- O framework segue SemVer a partir de `1.0`.
- Antes de `1.0`, mudanças na API documental (nomes de campos, estados, gates)
  **DEVEM** ser registradas em [`CHANGELOG.md`](CHANGELOG.md).
- Documentos normativos alterados **DEVEM** atualizar a versão no topo deste arquivo.
