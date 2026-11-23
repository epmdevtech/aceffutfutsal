# CLAUDE.md — Ponto de Entrada para Claude Code

Este arquivo é apenas um **atalho de entrada**. O contrato operacional do projeto é o
[`AGENTS.md`](AGENTS.md), que **prevalece** em caso de conflito.

## Leitura obrigatória no início da sessão

1. [`AGENTS.md`](AGENTS.md) — protocolo completo (precedência, regras, DoR, DoD, handoff).
2. [`PROJECT.md`](PROJECT.md) — estado canônico do projeto.
3. A SPEC e a TASK do escopo atribuído em `specs/` e `tasks/`.
4. `knowledge/` dos subsistemas afetados.

## Resumo operacional

- **Nunca implemente sem SPEC aprovada** (`status: approved`).
- Trabalhe **apenas** no escopo da TASK atribuída.
- Interfaces exigem discovery e design aprovados antes do código.
- Entregue **evidências** de QA (teste, log, screenshot).
- Não commite, não faça push e não abra PR sem pedido explícito.
- Ao encerrar, atualize `PROJECT.md`/`knowledge/` e preencha o handoff
  (`templates/handoff.md`).
- Declare no início: *"Contexto carregado: SPEC-XXX / TASK-XXX / perfil X, autonomia An."*

## Comandos de apoio

Se existir um `Makefile` ou scripts em `scripts/`, prefira-os a comandos ad hoc:

```bash
make test      # testes
make lint      # lint
make help      # lista de alvos disponíveis
```

Enquanto o projeto não tiver stack definida, não há comandos de build/teste.
