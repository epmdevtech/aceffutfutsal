# ROADMAP.md — Evolução Planejada

Este roadmap descreve a evolução do **Universal SDD** até a versão `1.0`.
O detalhamento é revisado a cada release; a ordem pode mudar com justificativa
registrada no [`CHANGELOG.md`](CHANGELOG.md).

Legenda de status: ✅ concluído · 🚧 em andamento · ⏳ planejado · 💡 em avaliação

---

## 0.1 — Núcleo documental ✅

**Objetivo:** tornar o framework utilizável de ponta a ponta com documentação e templates.

- ✅ `UNIVERSAL_SDD_FRAMEWORK.md` normativo
- ✅ `AGENTS.md` como protocolo operacional
- ✅ Pontos de entrada por ferramenta (`CLAUDE.md`, `GEMINI.md`, `COPILOT.md`)
- ✅ `PROJECT.md` como estado canônico
- ✅ `docs/` completo
- ✅ `standards/` (UX/UI, design system, acessibilidade, testes, gates)
- ✅ Catálogo de papéis em `agents/`
- ✅ Fluxos `feature`, `bugfix`, `spike`, `release`
- ✅ Perfis `lean`, `default`, `strict`
- ✅ Templates executáveis
- ✅ Diretórios operacionais (`specs/`, `tasks/`, `reviews/`, `adr/`)

---

## 0.2 — Validação de rastreabilidade ⏳

**Objetivo:** impedir artefatos órfãos e IDs inconsistentes.

- ⏳ Regras de campos mínimos por tipo de artefato (checklist automatizável)
- ⏳ Validador de IDs e nomes de arquivo
- ⏳ Verificação de links entre SPEC → TASK → REVIEW → ADR
- ⏳ Detecção de SPEC `approved` sem TASK
- ⏳ Detecção de TASK sem evidência
- ⏳ Relatório de conformidade (`docs/conformance.md`)

---

## 0.3 — Automação ⏳

**Objetivo:** transformar gates em verificações executáveis.

- ⏳ CLI `usf` para criar SPEC/TASK/ADR a partir de templates
- ⏳ Linter de Markdown com regras do framework
- ⏳ Checagem de gates em CI (perfil `default`)
- ⏳ Geração automática de resumo de `PROJECT.md` a partir de metadados
- ⏳ Hook de pré-commit para segredos

---

## 0.5 — Exemplos de referência ⏳

**Objetivo:** mostrar o framework aplicado em stacks diferentes.

- ⏳ Exemplo backend (API REST)
- ⏳ Exemplo frontend com design system e acessibilidade
- ⏳ Exemplo mobile
- ⏳ Exemplo de projeto `strict`
- ⏳ Guia "antes e depois" de sessões com IA

---

## 1.0 — Estável 💡

**Objetivo:** API documental estável e conformidade verificável.

- 💡 Congelamento da API documental (campos, estados, gates)
- 💡 Suíte de conformidade executável
- 💡 Migração assistida entre versões do framework
- 💡 Licença definida e política de releases
- 💡 Governança de contribuições normativas

---

## Fora de escopo (por ora)

- Ferramentas de gestão de projeto (Jira, Linear) — integração via `docs/` apenas.
- Geração de código a partir de SPEC — avaliar depois de `1.0`.
- Modelos de IA próprios — o framework é agnóstico de provedor.

---

## Como propor mudanças

1. Abra uma SPEC com o escopo proposto.
2. Se a mudança for arquitetural no framework, abra uma ADR.
3. Registre no `CHANGELOG.md` sob `Unreleased`.
4. Atualize este roadmap no mesmo PR.
