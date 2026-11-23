# Inicialização de Novos Projetos (Bootstrapping)

Guia para times que estão começando um projeto **do zero** com o Universal SDD.

---

## 1. Ordem recomendada

```
1. Criar repositório e estrutura do framework
2. Definir responsáveis e aprovadores
3. G0 — analisar/descrever o contexto (PROJECT.md)
4. Definir perfil de rigor
5. Definir padrões mínimos (UX, acessibilidade, testes, gates)
6. Preencher knowledge/ inicial
7. Primeiro discovery
8. Primeira SPEC
```

A stack **pode** ser definida antes ou depois do discovery, mas **deve** virar ADR
quando definida (ver `UNIVERSAL_SDD_FRAMEWORK.md` § 8).

---

## 2. Responsáveis

Antes de qualquer implementação, defina nominalmente:

| Responsabilidade | Quem |
| --- | --- |
| Dono do projeto | |
| Aprovador de SPEC | |
| Aprovador de design | |
| Aprovador de release | |
| Responsável técnico | |

Sem aprovador de SPEC definido, o projeto **não passa** de G3.

---

## 3. Preenchendo `PROJECT.md`

Preencha apenas o que é verificável. Para o resto, use `a definir`.

| Seção | Pergunta que responde |
| --- | --- |
| Identidade | Qual o nome, cliente e owner? |
| Objetivo | Que problema o produto resolve? |
| Escopo | O que está dentro e fora da release atual? |
| Stack | Com o que é construído e como se testa? |
| Estrutura | Como o repositório está organizado? |
| Artefatos | Quais SPECs/TASKs/ADRs existem? |
| Gates | Quais gates estão ativos? |
| Ambientes | Onde roda? |
| Riscos | O que pode dar errado e quem resolve? |

---

## 4. Analisando um repositório existente

Se o projeto já tem código, peça ao agente:

1. Liste linguagens, frameworks, dependências e comandos de build/teste.
2. Descreva a arquitetura aparente e os módulos.
3. Identifique padrões (nomenclatura, camadas, testes).
4. Aponte decisões arquiteturais implícitas que merecem ADR retroativa.
5. Aponte riscos e dívidas evidentes.

O resultado vira `PROJECT.md` + `knowledge/` + ADRs retroativas — **nunca** uma
SPEC de funcionalidade nova.

---

## 5. Defesa contra os erros comuns

| Erro | Antídoto |
| --- | --- |
| Começar a codar sem SPEC | R1 em `AGENTS.md`; DoR obrigatório |
| Inventar requisito | hipótese marcada + pergunta ao responsável |
| Escopo crescendo | R2 + R11; sugestões vão para `PROJECT.md` § Riscos |
| Docs desatualizadas | R13 + DoD; revisão por release |
| Perder contexto entre sessões | handoff obrigatório no fim da sessão |
| IA aprovando a si mesma | R12; aprovação sempre humana |

---

## 6. Checklist de bootstrapping

- [ ] Estrutura copiada e commitada.
- [ ] Responsáveis e aprovadores definidos.
- [ ] `PROJECT.md` preenchido (sem fatos inventados).
- [ ] Perfil de rigor escolhido em `profiles/`.
- [ ] `standards/` revisado para o projeto.
- [ ] `knowledge/` inicial preenchido.
- [ ] ADR de adoção do framework criada.
- [ ] Primeiro discovery iniciado.
