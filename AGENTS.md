# AGENTS.md — Protocolo Comum para Pessoas e Agentes de IA

Este é o **contrato operacional** do projeto. Vale para humanos, agentes de IA,
assistentes no editor, CLIs e automações. Quando houver conflito entre este arquivo
e um arquivo de ferramenta (`CLAUDE.md`, `GEMINI.md`, `COPILOT.md`), **este arquivo
prevalece** — os demais são apenas atalhos de entrada.

---

## 1. Ordem de precedência da verdade

Ao decidir o que implementar ou como agir, siga esta ordem:

1. **SPEC aprovada** do escopo em questão (`specs/SPEC-*.md`, `status: approved`).
2. **`PROJECT.md`** — estado canônico do projeto.
3. **Código + evidências de QA** — comportamento realmente entregue.
4. **ADRs** — decisões arquiteturais vigentes (`adr/`).
5. **`knowledge/`** — contexto e padrões do projeto.
6. **`standards/`** — critérios de qualidade e processo.

Se duas fontes divergirem, **pare e reporte**. A divergência é tratada como:

| Situação | Classificação | Ação |
| --- | --- | --- |
| Código não corresponde à SPEC | defeito | abrir tarefa de correção |
| SPEC pede algo que o projeto não prevê | mudança de escopo | exigir aprovação humana e nova versão da SPEC |
| `PROJECT.md` desatualizado | dívida documental | tarefa de documentação |
| ADR contraria a SPEC | conflito de decisão | escalar para aprovação humana |

**Nunca** "conserte" a divergência alterando silenciosamente a SPEC, o `PROJECT.md`
ou o código para fazer os três concordarem.

---

## 2. Regras invioláveis

| # | Regra |
| --- | --- |
| R1 | Toda implementação começa por uma **SPEC aprovada**. Sem SPEC, apenas análise e proposta. |
| R2 | Não implementar nada fora do escopo escrito na SPEC ou na TASK atribuída. |
| R3 | Não inventar requisitos. Dúvida vira **pergunta** ou **suposição registrada** e explicitamente marcada. |
| R4 | Não alterar arquivos de governança (`AGENTS.md`, `UNIVERSAL_SDD_FRAMEWORK.md`, `standards/`) sem tarefa documental aprovada. |
| R5 | Toda mudança de interface exige discovery e design aprovados (G1 e G2) **antes** do código. |
| R6 | Toda entrega precisa de **evidência**: teste, log, screenshot, gravação ou checklist preenchido. |
| R7 | Mudanças arquiteturais geram **ADR** antes ou junto da implementação. |
| R8 | Segredos nunca entram no repositório, em logs, em evidências ou em documentação. |
| R9 | Não commitar, não fazer push e não abrir PR sem pedido explícito do responsável. |
| R10 | Não apagar ou reescrever histórico de specs, ADRs ou reviews. Substitua por nova versão e marque a anterior como `superseded`. |
| R11 | Não ampliar escopo para "aproveitar" a tarefa. Melhorias fora do escopo vão para `PROJECT.md` § Riscos e Pendências ou viram nova SPEC. |
| R12 | A IA não aprova a própria entrega. Aprovação de SPEC e aceite de qualidade são humanos. |
| R13 | Toda alteração relevante atualiza a documentação afetada na mesma entrega. |
| R14 | Preserve o estilo, os padrões e as ferramentas já existentes no repositório. |
| R15 | Em caso de conflito entre velocidade e processo, **prevalece o processo**. |

---

## 3. Níveis de autonomia

Definidos pelo perfil de rigor ativo (`profiles/`).

| Nível | Nome | A IA pode | A IA não pode |
| --- | --- | --- | --- |
| A0 | Assistivo | responder, analisar, propor, rascunhar | editar arquivos |
| A1 | Supervisionado | editar código e docs dentro da TASK | commitar, mudar arquitetura, criar SPEC |
| A2 | Autônomo em escopo | implementar a TASK completa, escrever testes, atualizar docs | aprovar, fazer merge, mudar escopo |
| A3 | Autônomo em fluxo | executar o fluxo completo até review | pular gates, aprovar sem humano |

Padrão do projeto: **A2** (ver [`profiles/default.md`](profiles/default.md)).
Nenhum perfil permite pular os gates G2 (design) e G3 (SPEC aprovada).

---

## 4. Início de sessão (obrigatório)

Antes de qualquer ação, o agente deve:

1. Ler `PROJECT.md` inteiro.
2. Ler este `AGENTS.md`.
3. Identificar a **TASK** atribuída e a **SPEC** correspondente.
4. Ler a SPEC e anexos (design, ADR relacionada).
5. Ler `knowledge/` dos subsistemas afetados.
6. Verificar o estado do git (`git status`, branch atual).
7. Confirmar o **Definition of Ready** (§ 6). Se falhar, **não implementar** — pedir o que falta.

Ao final, declarar em uma linha: *"Contexto carregado: SPEC-XXX / TASK-XXX / perfil X, autonomia An."*

---

## 5. Fim de sessão (obrigatório)

1. Atualizar `PROJECT.md` se o estado canônico mudou.
2. Atualizar `knowledge/` com o que foi aprendido (decisões, armadilhas, comandos).
3. Registrar evidências de QA em `reviews/` ou na TASK.
4. Preencher o **handoff** usando [`templates/handoff.md`](templates/handoff.md):
   - o que foi feito;
   - o que ficou pendente;
   - o que o próximo agente precisa saber;
   - riscos e decisões abertas.
5. Não deixar trabalho pela metade sem registrar o estado exato.

---

## 6. Definition of Ready (DoR)

Uma TASK só pode começar quando **todos** os itens forem verdadeiros:

- [ ] Existe `specs/SPEC-*.md` com `status: approved`.
- [ ] A SPEC tem critérios de aceite verificáveis.
- [ ] A TASK referencia o ID da SPEC.
- [ ] O escopo da TASK é pequeno o suficiente para uma sessão/entrega revisável.
- [ ] Dependências (design, ADR, acesso, ambiente) estão resolvidas.
- [ ] Para interfaces: design aprovado (G2) e critérios de acessibilidade definidos.
- [ ] Existe forma de verificar o resultado (teste, comando, checklist).

Faltando qualquer item: pedir ao responsável humano.

---

## 7. Definition of Done (DoD)

Uma TASK só é concluída quando **todos** os itens forem verdadeiros:

- [ ] Todos os critérios de aceite da SPEC estão atendidos.
- [ ] Testes automatizados cobrem o comportamento novo/alterado e passam.
- [ ] QA manual aplicável executado, com evidência anexada.
- [ ] Acessibilidade validada (quando houver interface).
- [ ] Design Review e Code Review aprovados (G5).
- [ ] Documentação afetada atualizada (`PROJECT.md`, `knowledge/`, ADRs).
- [ ] Nenhuma alteração fora do escopo.
- [ ] Sem segredos ou dados sensíveis em arquivos versionados.
- [ ] Handoff preenchido.

---

## 8. Formato de handoff

Use [`templates/handoff.md`](templates/handoff.md). Estrutura mínima:

```md
## Handoff — <data> — TASK-XXX
Estado: <concluída | parcial | bloqueada>
Feito: <bullets objetivos>
Não feito / pendente: <bullets>
Decisões tomadas: <bullets + link de ADR/SPEC>
Riscos: <bullets>
Próximo passo: <ação concreta>
Arquivos tocados: <lista>
```

---

## 9. Como perguntar

- Uma pergunta por vez, específica e acionável.
- Anexe as opções consideradas e a recomendação.
- Se conseguir avançar sem a resposta, registre a **suposição** em uma seção
  `## Suposições` da TASK, marque com `> ⚠️ Suposição:` e continue apenas se
  o risco for baixo e reversível.
- Nunca use suposição para decisões de arquitetura, dados, segurança, dinheiro
  ou contrato com o cliente.

---

## 10. Convenções de identificação

| Prefixo | Artefato | Diretório | Exemplo |
| --- | --- | --- | --- |
| `DISC-###` | Discovery de produto/UX | `specs/` | `specs/DISC-001-...md` |
| `DESIGN-###` | Design de interface | `specs/` | `specs/DESIGN-001-...md` |
| `SPEC-###` | Especificação | `specs/` | `specs/SPEC-001-...md` |
| `TASK-###` | Tarefa | `tasks/` | `tasks/TASK-001-...md` |
| `ADR-####` | Decisão arquitetural | `adr/` | `adr/0001-...md` |
| `REV-###` | Revisão | `reviews/` | `reviews/REV-001-...md` |

Rastreabilidade obrigatória: toda TASK cita sua SPEC; toda SPEC cita discovery/design
quando aplicável; todo review cita a TASK e a SPEC.

---

## 11. Uso de IA — limites explícitos

A IA **não pode**, em nenhuma hipótese:

- aprovar SPEC, design ou release;
- aceitar risco de negócio ou mudar requisito;
- alterar contratos públicos de API sem SPEC;
- modificar esquema de dados ou migrações sem SPEC e ADR;
- lidar com credenciais, chaves ou dados pessoais reais em testes;
- executar comandos destrutivos (`rm -rf`, `DROP`, force-push, reset --hard)
  sem autorização explícita;
- introduzir dependências novas sem justificativa registrada e aprovação.

A IA **deve** parar e pedir decisão quando a ação for irreversível, ambígua ou
custe dinheiro/dados.

---

## 12. Referências

- [`UNIVERSAL_SDD_FRAMEWORK.md`](UNIVERSAL_SDD_FRAMEWORK.md) — definição normativa
- [`docs/agents.md`](docs/agents.md) — papéis e responsabilidades
- [`docs/workflows.md`](docs/workflows.md) — fluxos oficiais
- [`standards/quality-gates.md`](standards/quality-gates.md) — critérios de gate
- [`agents/README.md`](agents/README.md) — catálogo de papéis
