# Quality Gates

Critérios objetivos de entrada e saída para cada etapa. Um gate só fecha quando
**todos** os itens de saída estiverem satisfeitos e registrados.

---

## 1. Tabela geral

| Gate | Nome | Obrigatório | Aprova |
| --- | --- | --- | --- |
| G0 | Contexto | sempre | — |
| G1 | Discovery | interfaces/produto | humano |
| G2 | Design | interfaces | humano |
| G3 | SPEC | sempre | **humano** |
| G4 | Implementação + QA | código | verificação objetiva |
| G5 | Review | código | revisor independente |
| G6 | Release | publicação | humano |

---

## 2. G0 — Contexto

**Entrada:** repositório acessível.

**Saída:**

- [ ] `PROJECT.md` reflete o estado real.
- [ ] `knowledge/` preenchido ao menos com stack e comandos.
- [ ] Perfil de rigor definido.
- [ ] Nenhuma divergência conhecida não registrada.

---

## 3. G1 — Discovery

**Entrada:** demanda com problema declarado.

**Saída:**

- [ ] `DISC-###` com problema, usuários, restrições e sucesso.
- [ ] Hipóteses marcadas.
- [ ] Escopo inicial e não-objetivos.
- [ ] Aprovação humana registrada (nome + data).

---

## 4. G2 — Design

**Entrada:** discovery aprovado.

**Saída:**

- [ ] `DESIGN-###` com fluxos, telas e estados obrigatórios.
- [ ] Componentes/tokens mapeados.
- [ ] Critérios de acessibilidade definidos (`standards/accessibility.md`).
- [ ] Textos revisados.
- [ ] Aprovação humana registrada.

---

## 5. G3 — SPEC

**Entrada:** discovery/design (quando aplicável) aprovados.

**Saída:**

- [ ] Campos mínimos preenchidos (`UNIVERSAL_SDD_FRAMEWORK.md` § 4.1).
- [ ] Critérios de aceite numerados e verificáveis.
- [ ] Rastreabilidade (DISC/DESIGN/ADR) preenchida.
- [ ] Riscos e dependências listados.
- [ ] `status: approved` com aprovador humano e data.

**Bloqueio:** nenhuma TASK pode entrar em `ready` antes deste gate.

---

## 6. G4 — Implementação + QA

**Entrada:** SPEC `approved` + TASK `ready`.

**Saída:**

- [ ] Escopo da TASK cumprido, sem extras.
- [ ] Testes passando (suíte definida em `knowledge/stack.md`).
- [ ] Teste de regressão para bug corrigido.
- [ ] Evidências anexadas (`standards/testing.md` § 5).
- [ ] Acessibilidade validada (quando interface).
- [ ] Nenhum segredo/dado real no diff.

---

## 7. G5 — Review

**Entrada:** G4 concluído.

**Saída:**

- [ ] `REV-###` preenchido.
- [ ] Design review: implementação corresponde ao design aprovado.
- [ ] Code review: legibilidade, padrões, testes, segurança.
- [ ] Divergências justificadas e registradas.
- [ ] Aprovação de revisor independente do autor.

**Bloqueio:** sem G5 não há release.

---

## 8. G6 — Release

**Entrada:** G5 aprovado.

**Saída:**

- [ ] `CHANGELOG.md` atualizado.
- [ ] Versão definida (SemVer).
- [ ] `PROJECT.md` atualizado.
- [ ] Checklist de release assinado.
- [ ] Plano de rollback definido.
- [ ] Verificação pós-deploy registrada.
- [ ] Aprovação humana.

---

## 9. Exceções

Registrar na TASK:

```md
## Exceção de gate
- Gate dispensado: G2
- Justificativa: <...>
- Risco aceito por: <nome humano> em AAAA-MM-DD
- Plano de regularização: <ação + prazo>
```

G3 e G5 **não** admitem exceção.

---

## 10. Checklist rápido por entrega

- [ ] SPEC aprovada existe e é referenciada.
- [ ] TASK tem escopo fechado.
- [ ] Testes cobrem o comportamento novo.
- [ ] Evidência anexada.
- [ ] Docs atualizadas.
- [ ] Review aprovado.
- [ ] Nada fora do escopo.
