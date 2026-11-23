# Governança

Governança é o conjunto de regras que garante que o processo **não** seja
contornado — especialmente por agentes de IA, que tendem a otimizar para "entregar
algo" em vez de "entregar o certo".

---

## 1. Autoridade

| Artefato | Autoridade | Pode ser alterado por |
| --- | --- | --- |
| `UNIVERSAL_SDD_FRAMEWORK.md` | normativa | SPEC + ADR + revisão humana |
| `AGENTS.md` | operacional | tarefa documental aprovada |
| `standards/` | critérios de qualidade | tarefa documental aprovada |
| `PROJECT.md` | estado canônico | SPEC/tarefa com evidência |
| `specs/`, `adr/`, `reviews/` | histórico | nova versão; nunca reescrita |
| `docs/` | explicativa | PR com revisão |

Ordem de precedência em conflito: **SPEC aprovada > `PROJECT.md` > código+QA >
ADR > `knowledge/` > `standards/`**.

---

## 2. Quem aprova o quê

| Gate | Aprovador | IA pode? |
| --- | --- | --- |
| G1 Discovery | responsável de produto | não |
| G2 Design | responsável de design/UX | não |
| G3 SPEC | aprovador humano nomeado | não |
| G4 QA | verificação objetiva (testes/evidências) | executa, não aprova release |
| G5 Review | revisor independente | sim, como revisor, se não for autor |
| G6 Release | responsável humano | não |
| ADR | architect + revisão | propõe, não aceita sozinha |

---

## 3. Mudanças de escopo

Mudança de escopo **nunca** é feita no código.

```
pedido novo → registrar em PROJECT.md § Riscos e Pendências
            → avaliar impacto
            → nova SPEC (ou nova versão da SPEC)
            → aprovação humana (G3)
            → nova TASK
```

Se o pedido for urgente, o caminho é **hotfix** com SPEC mínima registrada — não
é autorização para implementar sem registro.

---

## 4. Imutabilidade

- SPEC: nova versão substitui a anterior; a anterior vira `superseded`.
- ADR: nunca editada; correção = nova ADR que referencia a anterior.
- REV: nunca apagada; revisão complementar = novo REV.
- `PROJECT.md`: histórico de atualizações mantido no próprio arquivo.

---

## 5. Rastreabilidade mínima

Toda entrega deve permitir responder:

1. Qual SPEC autorizou isso? (link)
2. Qual TASK executou? (link)
3. Quem revisou? (link do REV)
4. Qual evidência prova que funciona? (teste/log/screenshot)
5. Qual ADR sustenta a decisão, se arquitetural? (link)

Se qualquer resposta for "não sei", a entrega **não está pronta**.

---

## 6. Segurança e privacidade

- Segredos **nunca** versionados (`.env` no `.gitignore`; apenas `.env.example`).
- Dados pessoais reais **nunca** em testes, fixtures ou evidências.
- A IA **não** lê nem reproduz segredos que apareçam no contexto.
- Acesso a produção exige autorização humana explícita.

---

## 7. Exceções

Toda exceção ao processo **DEVE** ser registrada na TASK com:

- regra dispensada;
- justificativa;
- risco aceito por (nome humano);
- data;
- plano de regularização.

Exceções não registradas são tratadas como violação de processo.

---

## 8. Auditoria

Uma auditoria de conformidade verifica:

- [ ] existe `PROJECT.md` com evidências;
- [ ] toda SPEC `approved` tem aprovador humano e data;
- [ ] toda TASK cita SPEC e tem evidência;
- [ ] todo review cita TASK e SPEC;
- [ ] nenhum histórico apagado;
- [ ] nenhum segredo versionado;
- [ ] gates do perfil cumpridos.

Checklist detalhado: `UNIVERSAL_SDD_FRAMEWORK.md` § 12.
