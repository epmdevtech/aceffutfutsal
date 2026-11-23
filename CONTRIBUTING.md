# CONTRIBUTING.md — Como Contribuir

Obrigado por contribuir com o **Universal SDD**. Este projeto é um framework de
processo, então a contribuição de documentação e de critérios tem o mesmo peso de
contribuição de código.

---

## 1. Antes de começar

1. Leia [`README.md`](README.md), [`UNIVERSAL_SDD_FRAMEWORK.md`](UNIVERSAL_SDD_FRAMEWORK.md)
   e [`AGENTS.md`](AGENTS.md).
2. Verifique se já existe issue/SPEC para o que você pretende fazer.
3. Para mudanças de conteúdo normativo, abra uma **SPEC** antes.

---

## 2. Tipos de contribuição

| Tipo | Precisa de SPEC? | Precisa de ADR? |
| --- | --- | --- |
| Correção de typo/link | não | não |
| Clareza em `docs/` | não | não |
| Novo template | sim | não |
| Mudança em gate, estado ou invariante | sim | sim |
| Novo perfil de rigor | sim | sim |
| Automação/CLI | sim | sim, se alterar o núcleo |

---

## 3. Fluxo

```
issue → (SPEC se aplicável) → TASK → PR → review → merge
```

- Branches: `feat/<slug>`, `fix/<slug>`, `docs/<slug>`, `chore/<slug>`.
- Commits: [Conventional Commits](https://www.conventionalcommits.org/).
- Um PR **DEVE** referenciar a TASK e a SPEC correspondentes.

---

## 4. Estilo de documentação

- Idioma: **português (pt-BR)**.
- Markdown puro, sem HTML quando evitável.
- Títulos com hierarquia consistente (`#` único por arquivo).
- Tabelas para critérios, listas para passos.
- Uso normativo de **DEVE / NÃO DEVE / PODE / RECOMENDADO** em documentos normativos.
- Sem emojis, exceto onde já existirem (status `🚧` no topo dos documentos principais).
- Links relativos entre arquivos do repositório.

---

## 5. Critérios de aceite de um PR

- [ ] Escopo corresponde à TASK.
- [ ] Links internos funcionam.
- [ ] Nenhum segredo, dado pessoal real ou credencial.
- [ ] Documentos afetados atualizados (`PROJECT.md`, `CHANGELOG.md` quando aplicável).
- [ ] Revisão de pelo menos uma pessoa.
- [ ] Sem quebra de compatibilidade não anunciada no `CHANGELOG.md`.

---

## 6. Revisão

- Revise o conteúdo, não o autor.
- Aponte o problema e sugira alternativa.
- Aprovação de mudança normativa exige revisão humana; a IA **não** aprova
  (ver `AGENTS.md` R12).

---

## 7. Conduta

Ao participar, você concorda com o [`CODE_OF_CONDUCT.md`](CODE_OF_CONDUCT.md).
