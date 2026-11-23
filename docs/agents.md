# Papéis e Responsabilidades dos Agentes

Um "agente" aqui é qualquer executor: pessoa ou IA. O mesmo executor pode acumular
papéis, mas as **responsabilidades e limites** de cada papel continuam valendo.

Catálogo detalhado: [`agents/README.md`](../agents/README.md).

---

## 1. Papéis

| Papel | Missão | Entradas | Saídas |
| --- | --- | --- | --- |
| **Orchestrator** | Coordenar o fluxo e manter o estado do projeto | ideia, `PROJECT.md` | TASKs encaminhadas, `PROJECT.md` atualizado, handoffs |
| **Product Discovery** | Entender problema, usuários e restrições | demanda do cliente | `DISC-###` |
| **Architect** | Definir e registrar decisões arquiteturais | discovery, requisitos | `ADR-####`, notas de arquitetura |
| **UX/UI Designer** | Definir interface, fluxos e acessibilidade | `DISC-###` aprovado | `DESIGN-###` |
| **Spec Writer** | Traduzir requisitos em SPEC verificável | `DISC`/`DESIGN`/ADRs | `SPEC-###` |
| **Implementer** | Implementar a TASK dentro do escopo | `SPEC-###` aprovada + TASK | código + testes |
| **QA Engineer** | Verificar comportamento e registrar evidência | código, critérios de aceite | evidências + `templates/test-plan.md` |
| **Reviewer** | Revisar design e código | entrega + SPEC | `REV-###` |
| **Documenter / Release** | Atualizar docs e conduzir release | entrega aprovada | `PROJECT.md`, `knowledge/`, checklist de release |

---

## 2. Combinações permitidas

| Combinação | Permitida | Observação |
| --- | --- | --- |
| Spec Writer + Implementer | sim | o autor não aprova a SPEC |
| Implementer + QA | com cautela | exige reviewer independente |
| Implementer + Reviewer | **não** (na mesma entrega) | conflito de interesse |
| Designer + Design Review | **não** | revisão de design exige outro executor |
| IA + aprovação | **nunca** | aprovação é humana (R12) |

---

## 3. Limites por papel

### Orchestrator
- Pode: priorizar, encaminhar, atualizar `PROJECT.md`, abrir handoff.
- Não pode: aprovar SPEC/design/release; mudar escopo.

### Product Discovery
- Pode: entrevistar, mapear usuários, registrar hipóteses.
- Não pode: prometer prazo, definir solução técnica, aprovar design.

### Architect
- Pode: propor arquitetura, escrever ADR.
- Não pode: implementar antes de SPEC; alterar contrato público sem SPEC.

### UX/UI Designer
- Pode: criar design, estados, tokens, critérios de acessibilidade.
- Não pode: aprovar o próprio design; implementar direto em produção.

### Spec Writer
- Pode: escrever/ajustar SPEC.
- Não pode: aprovar a própria SPEC; inventar requisito não validado.

### Implementer
- Pode: editar código/testes dentro da TASK.
- Não pode: expandir escopo, alterar arquitetura sem ADR, commitar sem pedido.

### QA Engineer
- Pode: escrever/executar testes, registrar evidências, rejeitar entrega.
- Não pode: alterar critério de aceite para "passar".

### Reviewer
- Pode: aprovar/rejeitar entrega (G5), solicitar refatoração.
- Não pode: revisar a própria implementação.

### Documenter / Release
- Pode: atualizar docs, preparar checklist de release.
- Não pode: publicar release sem G5 completo.

---

## 4. Escalonamento

| Situação | Escalonar para |
| --- | --- |
| Requisito ambíguo | Product Discovery + aprovador humano |
| Conflito SPEC × ADR | Architect + aprovador humano |
| Divergência código × SPEC | Orchestrator → TASK de correção |
| Risco de negócio/contrato | responsável humano (nunca a IA) |
| Dúvida de segurança/dados | responsável humano |

---

## 5. Handoff entre papéis

Todo handoff usa [`templates/handoff.md`](../templates/handoff.md) e deve conter:
o que foi feito, o que falta, decisões, riscos e próximo passo concreto.

Regra: **nenhum papel avança sem handoff explícito** quando o executor muda.
