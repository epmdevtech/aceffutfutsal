# Fluxo: Feature

Fluxo completo para uma nova funcionalidade ou mudança de comportamento.

---

## 1. Diagrama

```
Ideia
  │
  ▼
[G0] Contexto — PROJECT.md + knowledge/ atualizados
  │
  ▼
Discovery (DISC-###)
  │
  ▼
[G1] Aprovação de discovery (humano)
  │
  ▼
Arquitetura → ADR (se aplicável)
  │
  ▼
Design (DESIGN-###)
  │
  ▼
[G2] Aprovação de design + acessibilidade (humano)
  │
  ▼
SPEC (SPEC-###)
  │
  ▼
[G3] Aprovação de SPEC (humano)  ◀── obrigatório
  │
  ▼
TASK (TASK-###)
  │
  ▼
Implementação + testes
  │
  ▼
[G4] QA + evidências
  │
  ▼
Review (REV-###) — design review + code review
  │
  ▼
[G5] Aprovação de review  ◀── obrigatório
  │
  ▼
Documentação (PROJECT.md, knowledge/, CHANGELOG)
  │
  ▼
[G6] Release (workflows/release.md)
```

---

## 2. Passo a passo

### F1 — Contexto (G0)

- Ler `PROJECT.md`, `AGENTS.md`, `knowledge/`.
- Atualizar o que estiver desatualizado, com evidência.
- Confirmar perfil de rigor ativo.

### F2 — Discovery (G1)

- Criar `specs/DISC-001-<slug>.md` a partir de `templates/discovery.md`.
- Registrar problema, usuários, restrições, métricas e hipóteses.
- Solicitar aprovação humana; registrar nome e data.

**Pular?** Só em perfil `lean` ou mudança sem risco de produto — registrar a
exceção na TASK.

### F3 — Arquitetura (opcional)

- Se a mudança altera estrutura, contrato ou tecnologia, criar `adr/####-<slug>.md`.
- A ADR precisa existir **antes** da SPEC se ela condicionar o comportamento.

### F4 — Design (G2)

- Criar `specs/DESIGN-001-<slug>.md` a partir de `templates/design.md`.
- Cobrir estados obrigatórios, componentes/tokens e acessibilidade.
- Solicitar aprovação humana de design.

**Obrigatório** quando houver interface.

### F5 — SPEC (G3)

- Criar `specs/SPEC-001-<slug>.md` a partir de `templates/spec.md`.
- Numerar RF/RNF/CA; preencher rastreabilidade.
- Mover para `in-review` e solicitar aprovação.
- **Não iniciar implementação antes de `status: approved`.**

### F6 — TASK

- Criar `tasks/TASK-001-<slug>.md` a partir de `templates/task.md`.
- Escopo fechado, passos, plano de verificação, evidências.
- Confirmar Definition of Ready (`AGENTS.md` § 6).

### F7 — Implementação + QA (G4)

- Implementar apenas o escopo.
- Escrever/atualizar testes.
- Rodar comandos registrados em `knowledge/stack.md`.
- Anexar evidências.
- Validar acessibilidade quando interface.

### F8 — Review (G5)

- Criar `reviews/REV-001-<slug>.md` a partir de `templates/review.md`.
- Design review + code review por revisor independente.
- Resolver achados bloqueantes.

### F9 — Documentação

- Atualizar `PROJECT.md`.
- Atualizar `knowledge/`.
- Atualizar `CHANGELOG.md`.
- Atualizar a SPEC para `verified`.

### F10 — Release (G6)

- Seguir [`release.md`](release.md).

---

## 3. Checklist final

- [ ] SPEC `verified`, com aprovador humano e data.
- [ ] TASK `done` com evidências.
- [ ] REV aprovado.
- [ ] `PROJECT.md` e `knowledge/` atualizados.
- [ ] `CHANGELOG.md` atualizado.
- [ ] Nada fora do escopo.
- [ ] Handoff preenchido.

---

## 4. Falhas comuns

| Falha | Correção |
| --- | --- |
| Implementar antes do G3 | parar; reclassificar como proposta |
| Design "no código" | reverter para discovery/design |
| Escopo crescendo | mover extras para nova SPEC |
| Evidência ausente | bloquear G4 |
| Review do próprio autor | trocar revisor |
