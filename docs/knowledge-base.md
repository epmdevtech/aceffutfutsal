# Base de Conhecimento

`knowledge/` guarda o **contexto durável do projeto**: o que o código não conta
sozinho e que um novo agente precisa saber para trabalhar corretamente.

Não é diário, não é changelog e não é cópia de documentação de biblioteca.

---

## 1. O que entra

| Categoria | Exemplo |
| --- | --- |
| **Stack** | linguagem, frameworks, versões, gerenciadores, comandos |
| **Domínio** | regras de negócio, glossário, entidades, fluxos críticos |
| **Convenções** | estilo de código, branches, commits, testes, pastas |
| **Armadilhas** | bugs conhecidos, comportamento não óbvio, limitações |
| **Operação** | como rodar local, variáveis de ambiente (sem segredos), deploy |
| **Integrações** | APIs externas, contratos, limites de uso |

---

## 2. O que não entra

- Segredos, tokens, senhas, dados pessoais reais.
- Informação que já está no código e é evidente.
- Conteúdo copiado de docs de terceiros sem contexto do projeto.
- Especulação não marcada como hipótese.
- Histórico de conversa.

---

## 3. Estrutura

```
knowledge/
├── README.md        # este documento (índice e regras)
├── stack.md         # stack, comandos, versões, ambientes
├── domain.md        # domínio, glossário, regras de negócio
└── conventions.md   # padrões de código, testes, branches, commits
```

Novos arquivos seguem `knowledge/<tema>.md` e **DEVEM** ser listados no índice.

---

## 4. Como escrever

- Frases curtas, afirmativas, verificáveis.
- Uma seção por assunto; nada de parágrafos gigantes.
- Toda afirmação técnica relevante deve ter origem: comando, arquivo, link de PR
  ou ADR.
- Hipóteses são marcadas com `> ⚠️ Hipótese:`.
- Datas em `AAAA-MM-DD`.

### Modelo

```md
## <Assunto>

- **Fato:** <o que é>
- **Origem:** <arquivo:linha | comando | PR | ADR>
- **Impacto:** <o que muda na prática>
```

---

## 5. Atualização

| Evento | Ação |
| --- | --- |
| Stack definida/alterada | atualizar `stack.md` + ADR |
| Nova regra de negócio | atualizar `domain.md` + SPEC |
| Convenção adotada | atualizar `conventions.md` |
| Armadilha descoberta | adicionar em `conventions.md` ou `domain.md` |
| Fim de sessão com aprendizado | atualizar o arquivo afetado no handoff |

A atualização faz parte do Definition of Done (ver `AGENTS.md` § 7).

---

## 6. Revisão

- Revisão a cada release: remover o que ficou desatualizado.
- Divergência entre `knowledge/` e código é **dívida documental** e deve ser
  corrigida (ver `UNIVERSAL_SDD_FRAMEWORK.md` § 9).
- Nunca apague histórico relevante sem registrar a substituição.
