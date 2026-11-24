# REV-001 — Site institucional e blog da ACEFF Futsal

```yaml
id: REV-001
task: TASK-001
spec: SPEC-001
type: design+code
reviewer: pending
author: EPMDEVTECH / Codex
date: 2026-11-23
result: pending
```

## Material para revisão

- Commit [`c86fc31`](https://github.com/epmdevtech/aceffutfutsal/commit/c86fc3168461cbe13762184a196f922969d0284e) em `develop` e `main`, com implementação React, conteúdo editorial, scripts de build, configurações Docker e workflows.
- [DESIGN-001 aprovado](../specs/DESIGN-001-site-institucional.md) e [SPEC-001](../specs/SPEC-001-site-institucional.md).
- Evidências e pendências de QA na [TASK-001](../tasks/TASK-001-desenvolvimento-site-aceff.md).
- CI e Quality concluídos com sucesso para o push em `main`, com testes dos dois cenários de matrícula. [CI](https://github.com/epmdevtech/aceffutfutsal/actions/runs/45304575512) e [Quality](https://github.com/epmdevtech/aceffutfutsal/actions/runs/45304575551)

## Design e acessibilidade

| Item | Evidência para o revisor |
| --- | --- |
| Navegação responsiva | Playwright nas larguras 375, 390, 768, 1366 e 1920 px |
| Teclado e foco | Menu mobile acionado por teclado, FAQ recolhível e lightbox com foco inicial, ciclo de Tab, setas, Esc e retorno à miniatura |
| Interesse em matrícula | Validação com foco em campo inválido, destino sintético interceptado e alternativa pelo Instagram sem número oficial |
| Acessibilidade manual | Conferidos foco do link de salto, abertura e fechamento do menu e retorno à miniatura no Chromium a 320 px. A árvore de acessibilidade expôs o diálogo e seu botão de fechar. Pendente a verificação com leitor de tela |

## Auditoria do build de produção

Medições da home com Lighthouse 13.4.0 em Chromium e limitação de rede e CPU simulada. O build do commit `c86fc31` foi servido pelo Vite Preview em contêiner isolado na porta 5219.

| Perfil | Desempenho | Acessibilidade automatizada | LCP | TBT |
| --- | ---: | ---: | ---: | ---: |
| Móvel, primeira execução | 49/100 | 95/100 | 5,13 s | 3.374 ms |
| Móvel, repetição | 93/100 | 95/100 | 1,63 s | 297 ms |
| Desktop | 99/100 | 95/100 | 0,94 s | 26 ms |

- A repetição móvel atingiu as metas de LCP e nota de desempenho. A primeira execução ficou acima de 2,0 s e abaixo de 90 pontos, com maior tempo de bloqueio. Repetir em condições controladas para avaliar a variabilidade antes do aceite.
- As três execuções apontaram 44 elementos com contraste abaixo de 4,5:1. Os casos registrados têm contraste de 3,84:1 ou 4,23:1. A auditoria também apontou um salto na hierarquia dos títulos da FAQ e 14 nomes acessíveis de links que divergem do rótulo visível.
- No Chromium a 320 px, as quatro rotas responderam com HTTP 200 e permaneceram sem rolagem horizontal. A home respeitou a preferência de movimento reduzido. A pontuação automatizada de acessibilidade é evidência parcial para WCAG.

## Código e entrega

- Conferir a renderização do artigo e os metadados na URL direta, a exclusão dos rascunhos e a configuração de build e deploy.
- Revisar o conteúdo institucional com a ACEFF. A publicação dos rascunhos de campeonatos depende de validação editorial.
- Corrigir os achados de acessibilidade e verificar a estabilidade do LCP móvel pela [TASK-002](../tasks/TASK-002-qa-desempenho-acessibilidade.md).
- Registrar o resultado de G5 após as correções, a verificação com leitor de tela e a revisão independente. A aprovação de G2 está registrada no DESIGN-001.
