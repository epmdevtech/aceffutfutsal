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
| Acessibilidade manual | Conferidos foco do link de salto, abertura e fechamento do menu e retorno à miniatura. A verificação com Orca está registrada abaixo |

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
- Registrar o resultado de G5 após a revisão independente. A aprovação de G2 está registrada no DESIGN-001.

## Revalidação da TASK-002

Resultados do build corrigido na `develop` local, medido nas mesmas condições da auditoria inicial. [TASK-002](../tasks/TASK-002-qa-desempenho-acessibilidade.md)

| Perfil | Desempenho | Acessibilidade automatizada | LCP | TBT |
| --- | ---: | ---: | ---: | ---: |
| Móvel, primeira execução | 95/100 | 100/100 | 1,53 s | 229 ms |
| Móvel, repetição | 94/100 | 100/100 | 1,60 s | 273 ms |
| Desktop | 100/100 | 100/100 | 0,82 s | 26 ms |

- As três medições ficaram abaixo de 2,0 s e acima de 90 pontos de desempenho. Os testes de contraste, hierarquia de títulos e correspondência de nomes acessíveis passaram nas três execuções.
- O navegador selecionou duas miniaturas na seção Sobre. A transferência das três fotos medidas caiu de 764 kB para 335 kB no perfil móvel, uma redução de 56%.
- Build, lint, formatação e tipos passaram. Vitest passou com 20 testes. Playwright passou com 55 testes em cada cenário de matrícula em Docker, cobrindo nomes acessíveis, hierarquia da FAQ e navegação por teclado.
- No Chromium, o botão principal apresentou contraste de 9,44:1 em repouso e 11,70:1 com o ponteiro sobre ele. A home permaneceu sem rolagem horizontal a 320 e 683 px, e o link de salto levou o foco ao conteúdo principal.
- A revisão independente G5 segue pendente.

## Verificação com leitor de tela

Orca 46.1 com AT-SPI 2.52 e Chromium em tela virtual a 390 px. As ações de teclado foram reproduzidas no navegador. Os anúncios abaixo vieram da saída de fala do Orca registrada em log, com síntese de áudio silenciosa. O build com formulário usou um número fictício e abertura de pop-up simulada como bloqueada.

| Fluxo | Evidência |
| --- | --- |
| Navegação | O Orca anunciou “Ir para o conteúdo” e os estados expandido e recolhido do menu. Enter levou o foco ao conteúdo principal |
| Galeria | O Orca anunciou a abertura do diálogo e o controle “Fechar visualização ampliada”. Após a correção, a seta anunciou o título “Jovem Atleta em Foco”. Esc devolveu o foco à miniatura |
| FAQ | O Orca anunciou os estados recolhido e expandido ao alternar a primeira pergunta |
| Matrícula com erro | O foco foi para o campo do responsável. O Orca anunciou o rótulo, “entrada inválida” e a descrição do erro |
| Matrícula com pop-up bloqueado | O foco foi para “Sua mensagem está pronta para você revisar e enviar”. Tab alcançou “Abrir conversa no WhatsApp”. “Enviar outro contato” devolveu o foco ao campo do responsável |
| Matrícula sem número configurado | O foco chegou ao link alternativo e o Orca anunciou “Fale com a ACEFF pelo Instagram” |

O teste inicial revelou a ausência de anúncio da foto seguinte e a perda de foco quando o formulário era substituído. O título da foto passou a anunciar as mudanças e o formulário passou a posicionar o foco na confirmação e no reinício. Lint, formatação, tipos, build e 20 testes unitários passaram. Os 55 E2E passaram nos dois cenários após as correções.

## Parecer independente G5

Para revisar as correções da TASK-002, compare o commit de abertura `71df533` com o commit que inclui esta seção. Use a prévia local em `http://localhost:5219/` para conferir os fluxos.

- [ ] Conferir a interface com o DESIGN-001, incluindo contraste, navegação, galeria e matrícula.
- [ ] Revisar o diff, o tratamento de foco e anúncios e a cobertura de regressão da TASK-002.
- [ ] Conferir as evidências do build, dos testes, do Lighthouse e do Orca registradas acima.
- [ ] Registrar o resultado, o nome do revisor, a data e eventuais ajustes solicitados.
