# PROJECT.md — Estado Canônico do Projeto

> **Este arquivo é a fonte canônica do estado atual do projeto.**
> Ele deve refletir o que existe de fato no repositório — não intenções, não planos.
> Atualizações exigem evidência (link de PR, commit, ADR ou evidência de QA).
>
> Regra: divergência entre este arquivo, a SPEC aprovada e o código/QA é **defeito**,
> **mudança de escopo** ou **dívida documental** — nunca resolvida em silêncio.

| Campo | Valor |
| --- | --- |
| Projeto | `aceffutfutsal` |
| Workspace | `EPMDEVTECH_Clientes` |
| Repositório | <https://github.com/epmdevtech/aceffutfutsal> |
| Owner | EPMDEVTECH |
| Perfil de rigor | `default` (ver [`profiles/default.md`](profiles/default.md)) |
| Status | `inicialização` |
| Versão do framework | `0.1.0` |
| Última atualização | `2026-11-23` |

---

## 1. Identidade e Objetivo

**Nome:** aceffutfutsal

**Objetivo do produto:** **a confirmar** com o cliente.

> **Hipótese registrada (não validada):** o nome sugere uma plataforma ou site
> relacionado a futsal (possivelmente ligado a uma federação, liga ou equipe
> chamada "Aceffut"). Esta hipótese **não é requisito** e deve ser confirmada
> antes de qualquer discovery, SPEC ou implementação.
>
> Enquanto não houver confirmação, nenhum agente deve implementar funcionalidades
> com base nesta hipótese.

**Stakeholders conhecidos:**

| Papel | Nome / Canal | Status |
| --- | --- | --- |
| Cliente | a confirmar | pendente |
| Responsável técnico | EPMDEVTECH | confirmado |
| Aprovador de SPEC | Elessandro / EPMDEVTECH | confirmado |
| Aprovador de Design | Elessandro / EPMDEVTECH | confirmado |
| Aprovador de Release | Elessandro / EPMDEVTECH | confirmado |

---

## 2. Escopo Atual

| Item | Estado |
| --- | --- |
| Escopo do produto | **não definido** |
| Escopo da release atual | **não definido** |
| Fora de escopo | **não definido** |

Nenhuma funcionalidade está aprovada. O repositório contém, neste momento,
apenas a estrutura do Universal SDD.

---

## 3. Stack e Arquitetura

| Camada | Decisão | Evidência |
| --- | --- | --- |
| Linguagem | **a definir** | — |
| Framework de aplicação | **a definir** | — |
| Banco de dados | **a definir** | — |
| Frontend / Design System | **a definir** | — |
| Infraestrutura / deploy | **a definir** | — |
| Observabilidade | **a definir** | — |
| Testes | **a definir** (mínimo exigido em [`standards/testing.md`](standards/testing.md)) | — |

**Arquitetura:** não definida. A primeira decisão arquitetural relevante deve ser
registrada como ADR em [`adr/`](adr/README.md).

---

## 4. Estrutura de Pastas (estado atual)

```
.
├── agents/
├── workflows/
├── profiles/
├── knowledge/
├── standards/
├── templates/
├── specs/
├── tasks/
├── reviews/
├── adr/
└── docs/
```

Nenhum código de aplicação existe ainda.

---

## 5. Artefatos Ativos

### 5.1 Specs

| ID | Título | Status | Aprovada por | Data |
| --- | --- | --- | --- | --- |
| — | — | — | — | — |

### 5.2 Tarefas

| ID | Spec | Título | Status |
| --- | --- | --- | --- |
| — | — | — | — |

### 5.3 ADRs

| ID | Título | Status | Data |
| --- | --- | --- | --- |
| [ADR-0001](adr/0001-adotar-universal-sdd.md) | Adotar o Universal SDD como processo de desenvolvimento | `accepted` | 2026-11-23 |

### 5.4 Reviews

| ID | Alvo | Tipo | Resultado |
| --- | --- | --- | --- |
| — | — | — | — |

---

## 6. Quality Gates Ativos

| Gate | Obrigatório | Observação |
| --- | --- | --- |
| G1 — Discovery | sim, para interfaces | ver [`standards/ux-ui.md`](standards/ux-ui.md) |
| G2 — Design | sim, para interfaces | inclui acessibilidade |
| G3 — SPEC aprovada | **sempre** | aprovação humana registrada |
| G4 — QA | sim | evidências anexadas |
| G5 — Review | sim | design + código |
| G6 — Release | sim | checklist de release |

Critérios detalhados em [`standards/quality-gates.md`](standards/quality-gates.md).

---

## 7. Base de Conhecimento

| Documento | Estado |
| --- | --- |
| [`knowledge/README.md`](knowledge/README.md) | criado (índice) |
| [`knowledge/stack.md`](knowledge/stack.md) | vazio — aguarda definição da stack |
| [`knowledge/domain.md`](knowledge/domain.md) | vazio — aguarda discovery |
| [`knowledge/conventions.md`](knowledge/conventions.md) | vazio — aguarda definição da stack |

---

## 8. Ambientes

| Ambiente | URL | Status |
| --- | --- | --- |
| Local | a definir | — |
| Staging | a definir | — |
| Produção | a definir | — |

---

## 9. Riscos e Pendências

| # | Descrição | Impacto | Ação | Dono | Status |
| --- | --- | --- | --- | --- | --- |
| 1 | Objetivo do produto não confirmado | Alto | Discovery com o cliente | EPMDEVTECH | aberto |
| 2 | Stack não definida | Alto | ADR de stack | EPMDEVTECH | aberto |
| 3 | Critérios de aprovação de SPEC não acordados | Médio | Definir aprovadores | EPMDEVTECH | resolvido |
| 4 | Licença não definida | Baixo | Definir antes de release pública | EPMDEVTECH | aberto |

---

## 10. Convenções do Repositório

- Idioma da documentação: **português (pt-BR)**.
- Idioma de código e identificadores: **inglês** (a confirmar na definição da stack).
- Commits: Conventional Commits (`feat:`, `fix:`, `docs:`, `chore:`, `refactor:`, `test:`).
- Branch principal: `main`.
- Toda mudança entra por SPEC + TASK (ver [`AGENTS.md`](AGENTS.md)).

---

## 11. Histórico de Atualizações

| Data | Mudança | Evidência |
| --- | --- | --- |
| 2026-11-23 | Criação do estado inicial do projeto e adoção do Universal SDD | commit `bc0ea47` / ADR-0001 |

---

## Como atualizar este arquivo

1. A mudança precisa estar coberta por uma SPEC aprovada ou por uma tarefa de manutenção documental.
2. Atualize apenas as seções afetadas.
3. Registre a linha no **Histórico de Atualizações** com data e evidência.
4. Se a mudança for arquitetural, crie ou atualize a ADR correspondente **antes** de refletir aqui.
