# Universal SDD (USF)

> 🚧 **Status: Em desenvolvimento ativo.** O framework evolui continuamente até a versão 1.0 e sua API documental ainda pode mudar.

Framework universal para aplicar **Spec-Driven Development (SDD)** em qualquer projeto de software, utilizando pessoas e agentes de IA de forma organizada, previsível e auditável.

---

## O que é o Universal SDD?

O **Universal SDD (USF)** é um framework open source para desenvolvimento orientado por especificações.

Seu objetivo é transformar requisitos aprovados em implementação rastreável, criando um processo reutilizável para qualquer linguagem, arquitetura ou ferramenta de IA.

O framework utiliza **três fontes complementares de verdade**:

1. **A SPEC aprovada** define o comportamento desejado de uma mudança.
2. **O `PROJECT.md`** registra o estado canônico do projeto.
3. **O código e as evidências de QA** demonstram o comportamento implementado.

Qualquer divergência entre essas fontes deve ser tratada como **defeito, mudança de escopo ou dívida documental** — nunca resolvida silenciosamente.

O framework é independente de:

- Linguagem de programação
- Framework
- Arquitetura
- Plataforma
- Provedor de IA

---

## Por que este projeto existe?

Ferramentas de IA aceleram o desenvolvimento, mas sem um processo consistente é comum ocorrer:

- expansão de escopo;
- requisitos inventados;
- alterações fora do objetivo;
- documentação inconsistente;
- perda de contexto entre sessões;
- dificuldade para revisar decisões.

O Universal SDD organiza todo o ciclo de desenvolvimento através de especificações, tarefas, revisões e documentação versionada.

---

## Como funciona?

```
Ideia
  ↓
Discovery de Produto e UX
  ↓
Arquitetura
  ↓
UX/UI Design
  ↓
Aprovação do Design
  ↓
SPEC técnica e funcional
  ↓
Aprovação Humana
  ↓
TASK
  ↓
Implementação
  ↓
QA automatizado e manual
  ↓
Design Review e Code Review
  ↓
Refatoração (se necessário)
  ↓
Documentação
  ↓
Release
```

Cada seta é um **quality gate** com critérios objetivos definidos em [`standards/quality-gates.md`](standards/quality-gates.md).

---

## Compatibilidade

| Camada | Exemplos |
| --- | --- |
| **Linguagens** | PHP · Java · C# · Go · Python · JavaScript · TypeScript · Kotlin · Swift · Rust e outras |
| **Frameworks** | Laravel · Symfony · Spring · .NET · Express · NestJS · Next.js · React · Angular · Vue · Flutter · React Native e outros |
| **Ferramentas de IA** | ChatGPT · Codex · Claude Code · Gemini · GitHub Copilot · Cursor · Windsurf · Aider |

---

## Estrutura do Framework

```
.
├── README.md
├── PROJECT.md
├── AGENTS.md
├── CLAUDE.md
├── GEMINI.md
├── COPILOT.md
├── UNIVERSAL_SDD_FRAMEWORK.md
├── CONTRIBUTING.md
├── CHANGELOG.md
├── ROADMAP.md
├── CODE_OF_CONDUCT.md
├── agents/          # papéis, missões, responsabilidades e limites
├── workflows/       # fluxos oficiais (feature, bugfix, spike, release)
├── profiles/        # perfis de rigor (lean, default, strict)
├── knowledge/       # base de conhecimento do projeto
├── standards/       # UX/UI, design system, acessibilidade, testes, gates
├── templates/       # artefatos executáveis
├── specs/           # especificações aprovadas
├── tasks/           # tarefas derivadas de specs
├── reviews/         # design review e code review
├── adr/             # decisões arquiteturais
└── docs/            # documentação do framework e do projeto
```

---

## Documentação

| Documento | Objetivo |
| --- | --- |
| [`README.md`](README.md) | Visão geral do framework |
| [`PROJECT.md`](PROJECT.md) | Estado canônico atual do projeto |
| [`UNIVERSAL_SDD_FRAMEWORK.md`](UNIVERSAL_SDD_FRAMEWORK.md) | Definição normativa do núcleo |
| [`AGENTS.md`](AGENTS.md) | Protocolo comum para pessoas e agentes de IA |
| [`docs/getting-started.md`](docs/getting-started.md) | Primeiros passos |
| [`docs/architecture.md`](docs/architecture.md) | Arquitetura do framework |
| [`docs/agents.md`](docs/agents.md) | Papéis e responsabilidades dos agentes |
| [`docs/workflows.md`](docs/workflows.md) | Fluxos oficiais |
| [`docs/knowledge-base.md`](docs/knowledge-base.md) | Base de conhecimento |
| [`docs/bootstrapping.md`](docs/bootstrapping.md) | Inicialização de novos projetos |
| [`docs/governance.md`](docs/governance.md) | Regras e governança |
| [`docs/best-practices.md`](docs/best-practices.md) | Boas práticas |
| [`docs/faq.md`](docs/faq.md) | Perguntas frequentes |
| [`CONTRIBUTING.md`](CONTRIBUTING.md) | Como contribuir |
| [`CHANGELOG.md`](CHANGELOG.md) | Histórico de versões |
| [`ROADMAP.md`](ROADMAP.md) | Evolução planejada |
| [`CODE_OF_CONDUCT.md`](CODE_OF_CONDUCT.md) | Código de conduta |
| [`standards/ux-ui.md`](standards/ux-ui.md) | Processo e critérios de UX/UI |
| [`standards/design-system.md`](standards/design-system.md) | Tokens, componentes e governança visual |
| [`standards/accessibility.md`](standards/accessibility.md) | Requisitos e validações de acessibilidade |
| [`standards/testing.md`](standards/testing.md) | Estratégia de testes e evidências |
| [`standards/quality-gates.md`](standards/quality-gates.md) | Critérios de entrada, saída e release |
| [`workflows/feature.md`](workflows/feature.md) | Fluxo completo de uma funcionalidade |
| [`agents/`](agents/README.md) | Missões, responsabilidades e limites dos papéis |
| [`templates/`](templates/README.md) | Artefatos executáveis de especificação, design, tarefas, testes e revisão |

---

## Princípios

1. A **SPEC aprovada** define o comportamento desejado da mudança.
2. O **`PROJECT.md`** registra o estado canônico do projeto.
3. **Código e evidências de QA** comprovam o comportamento entregue.
4. Toda implementação começa por uma **SPEC**.
5. Interfaces começam por **discovery e design aprovados** antes da implementação.
6. Toda SPEC precisa de **aprovação humana**.
7. A IA implementa **apenas o escopo aprovado**.
8. Toda implementação deve passar pelos **quality gates** aplicáveis.
9. Mudanças de interface exigem **revisão de design e acessibilidade**.
10. Mudanças arquiteturais geram **ADRs**.
11. A **documentação evolui junto com o código**.

---

## Primeiros Passos

1. Copie a estrutura do Universal SDD para seu projeto.
2. Solicite à IA que analise todo o repositório.
3. Gere automaticamente o `PROJECT.md`.
4. Identifique arquitetura, stack e padrões.
5. Preencha a **Base de Conhecimento**.
6. Defina os padrões de UX/UI, acessibilidade, testes e quality gates aplicáveis.
7. Aguarde discovery, design e SPEC aprovados antes de implementar uma interface.

Detalhamento em [`docs/getting-started.md`](docs/getting-started.md) e [`docs/bootstrapping.md`](docs/bootstrapping.md).

---

## Roadmap resumido

O planejamento detalhado e seu status são mantidos em [`ROADMAP.md`](ROADMAP.md).

| Versão | Foco |
| --- | --- |
| `0.1` | Núcleo documental, papéis, templates e quality gates |
| `0.2` | Perfis de rigor e validação de rastreabilidade |
| `0.3` | Automação (linters de artefatos, checagem de gates em CI) |
| `0.5` | Exemplos de referência por stack |
| `1.0` | API documental estável + suíte de conformidade |

---

## Licença

O código-fonte e a documentação de autoria da EPMDEVTECH neste repositório são distribuídos sob a [licença MIT](LICENSE). A fonte Barlow Condensed segue a [SIL Open Font License](public/fonts/OFL.txt). As fotografias, o escudo da Aceffut e as marcas de apoiadores seguem as respectivas autorizações de uso.
