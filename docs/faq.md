# Perguntas Frequentes

---

## Geral

**O Universal SDD funciona com qualquer stack?**
Sim. Nenhum documento normativo exige linguagem, framework ou ferramenta. Stack é
uma decisão do projeto, registrada em `PROJECT.md` e, quando relevante, em ADR.

**Preciso usar todas as pastas?**
A estrutura padrão é o ponto de partida. Um projeto `lean` pode começar sem
`specs/DISC` e `specs/DESIGN` (quando não houver interface), mas `specs/`,
`tasks/`, `reviews/` e `PROJECT.md` são sempre necessários.

**Isso serve para time pequeno ou uma pessoa só?**
Sim. Use `profiles/lean.md`. Os invariantes continuam: SPEC aprovada antes de
implementar e review da entrega.

**Preciso de ferramenta de IA para usar?**
Não. O framework é para pessoas e agentes. Sem IA, ele continua sendo um processo
de SDD com rastreabilidade.

---

## SPEC e TASK

**Posso implementar uma mudança mínima sem SPEC?**
Não. Mudança de comportamento exige SPEC. Correção de typo, formatação ou ajuste
que não altera comportamento pode ir em tarefa documental com evidência.

**Uma SPEC pode gerar várias TASKs?**
Sim, e é o esperado em mudanças grandes. Cada TASK referencia a mesma SPEC.

**A IA pode escrever a SPEC?**
Pode **rascunhar**. A aprovação (`status: approved`) é sempre humana.

**Quem aprova a SPEC?**
O aprovador nomeado no `PROJECT.md`. Sem aprovador definido, o projeto não passa
de G3.

**SPEC pode mudar depois de aprovada?**
Sim, via nova versão: a anterior vira `superseded`. Alterar silenciosamente é
violação (R10).

**Preciso de discovery para um bugfix?**
Não, se não houver mudança de interface nem de comportamento esperado. Se houver,
o bugfix vira mudança e segue o fluxo normal.

---

## Design e interface

**Posso implementar a tela enquanto o design é aprovado?**
Não. G2 precede o código de interface. Fazer "um rascunho de tela" como código de
produção é violação de R5.

**Preciso de design system desde o início?**
O padrão fica em `standards/design-system.md`. Projetos pequenos podem começar
com tokens mínimos; componentes novos entram por tarefa/ADR.

**Acessibilidade é obrigatória?**
É critério de aceite para interfaces (`standards/accessibility.md`). O nível alvo
é declarado no projeto — o padrão do framework é WCAG 2.2 AA.

---

## Processo e gates

**Dá para pular um gate?**
Só com exceção registrada na TASK (regra, justificativa, risco aceito por humano,
data, plano de regularização). G3 e G5 nunca são dispensados.

**O que é G0?**
O gate de contexto: `PROJECT.md` e `knowledge/` refletem o repositório antes de
qualquer trabalho novo.

**O que acontece se o código divergir da SPEC?**
Classifique (defeito, escopo, dívida documental) e trate por tarefa. Nunca
"conserte" alterando a SPEC ou o `PROJECT.md` para combinar com o código.

**Quem fecha o gate de QA?**
A verificação é objetiva (testes/evidências passando). O aceite de release (G6) é
humano.

---

## IA

**A IA pode commitar ou abrir PR?**
Somente com pedido explícito do responsável (R9).

**A IA pode aprovar a própria entrega?**
Não (R12). Ela pode revisar entrega alheia como Reviewer.

**O que fazer quando a IA "inventa" requisito?**
Interrompa, marque a suposição, e peça confirmação humana. Requisito inventado é
violação de R3.

**Como manter contexto entre sessões?**
Handoff obrigatório no fim da sessão (`templates/handoff.md`) + `PROJECT.md` e
`knowledge/` atualizados.

---

## Manutenção

**Como registrar uma decisão arquitetural?**
Crie `adr/####-<slug>.md` a partir de `templates/adr.md`. ADRs são imutáveis.

**Com que frequência reviso a documentação?**
A cada release, no mínimo. Divergência é dívida documental e deve ser corrigida.

**Posso apagar uma SPEC antiga?**
Não. Marque como `superseded` e mantenha o histórico.

**Como contribuir com o framework?**
Veja [`CONTRIBUTING.md`](../CONTRIBUTING.md). Mudança normativa exige SPEC + ADR.
