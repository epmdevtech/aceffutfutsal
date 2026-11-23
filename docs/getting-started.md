# Primeiros Passos

Este guia leva um repositório vazio a um projeto operando sob o Universal SDD.

---

## 1. Pré-requisitos

- Git inicializado (`git init`) e branch principal `main`.
- Um responsável humano definido para aprovar SPECs.
- Acesso ao repositório remoto (se houver).
- Nenhuma stack é exigida — o framework é agnóstico.

---

## 2. Copie a estrutura

Copie para a raiz do projeto:

```
AGENTS.md
PROJECT.md
UNIVERSAL_SDD_FRAMEWORK.md
CLAUDE.md / GEMINI.md / COPILOT.md   (apenas os que você usa)
agents/ workflows/ profiles/ knowledge/ standards/ templates/
specs/ tasks/ reviews/ adr/ docs/
```

Commit sugerido:

```bash
git add .
git commit -m "chore: adiciona estrutura do Universal SDD"
```

---

## 3. G0 — Contexto

Peça ao agente de IA para analisar **todo** o repositório e responder:

- Qual é a stack, o build e os comandos de teste?
- Qual é a arquitetura aparente e os módulos?
- Quais convenções de código o repositório já segue?
- Que decisões já estão implícitas no código?

Depois preencha:

1. [`PROJECT.md`](../PROJECT.md) — identidade, stack, arquitetura, ambientes.
2. `knowledge/README.md`, `knowledge/stack.md`, `knowledge/domain.md`,
   `knowledge/conventions.md`.
3. Qualquer ADR retroativa para decisões já tomadas.

> ⚠️ Nenhuma informação incerta deve ser escrita como fato. Use "a confirmar".

---

## 4. Defina os padrões

Confirme ou ajuste:

- `standards/ux-ui.md` — processo de discovery e design.
- `standards/accessibility.md` — nível WCAG alvo.
- `standards/testing.md` — tipos de teste e política de cobertura.
- `standards/quality-gates.md` — gates obrigatórios e responsáveis.
- `profiles/` — qual perfil de rigor o projeto usa (`default` por padrão).

Para um projeto pequeno ou protótipo, consulte `profiles/lean.md`.

---

## 5. Primeira mudança

1. **Discovery** — `specs/DISC-001-<slug>.md` (se houver produto/interface).
2. **Design** — `specs/DESIGN-001-<slug>.md` (se houver interface).
3. **SPEC** — `specs/SPEC-001-<slug>.md`, com critérios de aceite.
4. **Aprovação humana** — `status: approved`, com aprovador e data.
5. **TASK** — `tasks/TASK-001-<slug>.md`, referenciando `SPEC-001`.
6. **Implementação + QA**.
7. **Review** — `reviews/REV-001-<slug>.md`.
8. **Documentação** — `PROJECT.md` e `knowledge/` atualizados.
9. **Release** — conforme `workflows/release.md`.

---

## 6. Sessão com agente de IA

No início de cada sessão, o agente deve:

1. Ler `PROJECT.md` e `AGENTS.md`.
2. Ler a SPEC/TASK atribuídas.
3. Confirmar o Definition of Ready.
4. Declarar: *"Contexto carregado: SPEC-XXX / TASK-XXX / perfil X, autonomia An."*

Se o agente começar a implementar sem SPEC, **interrompa** e cite `AGENTS.md` R1.

---

## 7. Checklist do primeiro dia

- [ ] Estrutura copiada e commitada.
- [ ] `PROJECT.md` preenchido sem fatos inventados.
- [ ] `knowledge/` com stack e domínio (mesmo que parcial).
- [ ] Aprovadores de SPEC definidos.
- [ ] Perfil de rigor escolhido.
- [ ] Primeira SPEC em `draft`.

---

## Próximos passos

- [`docs/bootstrapping.md`](bootstrapping.md) — inicialização detalhada.
- [`docs/workflows.md`](workflows.md) — fluxos oficiais.
- [`workflows/feature.md`](../workflows/feature.md) — fluxo completo de feature.
