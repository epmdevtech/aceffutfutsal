# Arquitetura do Framework

O Universal SDD é um framework **documental e processual**. Sua "arquitetura" é a
organização das fontes de verdade, dos artefatos e dos gates — não há código de
execução obrigatório.

---

## 1. Camadas

```
┌───────────────────────────────────────────────┐
│  Entrada (por ferramenta)                    │
│  CLAUDE.md · GEMINI.md · COPILOT.md          │
└──────────────────────┬────────────────────────┘
                       │ aponta para
┌──────────────────────▼────────────────────────┐
│  Protocolo operacional                       │
│  AGENTS.md                                   │
└──────────────────────┬────────────────────────┘
                       │ aplica
┌──────────────────────▼────────────────────────┐
│  Núcleo normativo                            │
│  UNIVERSAL_SDD_FRAMEWORK.md                  │
└──────────────────────┬────────────────────────┘
                       │ especializado por
┌──────────────────────▼────────────────────────┐
│  Padrões e perfis                            │
│  standards/ · profiles/                      │
└──────────────────────┬────────────────────────┘
                       │ executado por
┌──────────────────────▼────────────────────────┐
│  Papéis e fluxos                             │
│  agents/ · workflows/                        │
└──────────────────────┬────────────────────────┘
                       │ produz
┌──────────────────────▼────────────────────────┐
│  Artefatos do projeto                        │
│  PROJECT.md · specs/ · tasks/ · reviews/     │
│  adr/ · knowledge/ · docs/                   │
└───────────────────────────────────────────────┘
```

---

## 2. Responsabilidades

| Camada | Responsabilidade | Muda com que frequência |
| --- | --- | --- |
| Entrada | adaptar o protocolo a cada ferramenta | raramente |
| Protocolo (`AGENTS.md`) | regras de conduta e operação | raramente |
| Núcleo | conceitos, estados, gates, invariantes | por versão do framework |
| Padrões | critérios de qualidade | por projeto/tecnologia |
| Perfis | nível de rigor | por projeto/fase |
| Papéis/fluxos | quem faz o quê e em que ordem | ocasionalmente |
| Artefatos | conteúdo do projeto | continuamente |

---

## 3. Fluxo de dados

```
Ideia
  → DISC-###      (problema, usuários, restrições)
  → DESIGN-###    (interface, estados, acessibilidade)
  → SPEC-###      (comportamento desejado + critérios de aceite)
  → TASK-###      (execução em escopo fechado)
  → código + testes (comportamento implementado)
  → REV-###       (design review + code review)
  → PROJECT.md / knowledge/ (estado canônico atualizado)
  → release
```

Nenhuma seta pode ser pulada sem registro explícito na TASK e aprovação do
responsável (ver `profiles/lean.md`).

---

## 4. Princípios de projeto do framework

1. **Agnóstico de tecnologia.** Nenhum documento normativo exige linguagem,
   framework ou ferramenta.
2. **Arquivos em texto puro.** Markdown versionado em Git — auditável e diffável.
3. **Rastreabilidade por ID.** `DISC` → `DESIGN` → `SPEC` → `TASK` → `REV`.
4. **Aprovação humana.** Gates de aprovação nunca são fechados por IA.
5. **Evidência sobre afirmação.** Estado só é "verdade" com prova.
6. **Imutabilidade de histórico.** Specs/ADRs/reviews são versionados, não reescritos.
7. **Degradação controlada.** Perfil `lean` reduz cerimônia, nunca invariantes.

---

## 5. Extensões previstas

| Extensão | Como entra |
| --- | --- |
| Novos templates | `templates/` + atualização de `templates/README.md` |
| Novos perfis | `profiles/` + atualização do núcleo § 11 |
| Novo papel | `agents/` + atualização de `docs/agents.md` |
| Novo fluxo | `workflows/` + atualização de `docs/workflows.md` |
| Automação | CLI/linters, sem alterar o núcleo documental |

Mudanças no núcleo exigem SPEC + ADR (ver [`ROADMAP.md`](../ROADMAP.md)).

---

## 6. Não-objetivos

- Não é um framework de código (não impõe camadas, DDD, hexagonal etc.).
- Não é uma ferramenta de build.
- Não substitui gestão de produto.
- Não implementa geração automática de código na versão `0.1`.
