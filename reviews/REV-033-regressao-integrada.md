# REV-033 — Regressão integrada dos builds locais

- [SPEC-032](../specs/SPEC-032-regressao-integrada.md)
- [TASK-035](../tasks/TASK-035-regressao-integrada.md)
- [SPEC-030](../specs/SPEC-030-host-canonico-metadados.md)
- Execução em 2026-12-03, no checkout de trabalho da `develop` em `e825920`, com alterações locais. O [registro de ambiente](../.sdd/evidencias/regressao-final/ambiente.log) identifica os artefatos usados.
- G5 aprovado por Elessandro / EPMDEVTECH em 2026-12-03.

## Testes e builds

- Validação de conteúdo, auditoria de design, lint, Prettier, TypeScript e Vitest passaram. O Vitest aprovou 62 testes em 9 arquivos. Os dois builds foram regenerados com Node 22.23.1 e pnpm 10.33.0. [Checks](../.sdd/evidencias/regressao-final/checks.log) · [Builds](../.sdd/evidencias/regressao-final/builds.log)
- Antes do ajuste, o cenário da 404 falhou na prévia porque a asserção esperava `noindex, follow`. A resposta trazia `noindex, nofollow`, conforme a SPEC-030. O ajuste em `tests/e2e/design.spec.ts` escolhe a diretiva conforme o modo. [Reprodução](../.sdd/evidencias/regressao-final/antes-404/relatorio/index.html)

| Matriz Playwright | Aprovados | Pulados | Falhas |
| --- | ---: | ---: | ---: |
| Build público | 280 | 55 | 0 |
| Prévia `prototype` | 293 | 41 | 1 |
| Reteste isolado da galeria na prévia | 1 | 0 | 0 |

Os pulos são condições de elegibilidade do build ou de largura, incluindo casos amostrados uma vez para evitar repetições. O teste de 404 passou nos cinco projetos de viewport de cada build. [Relatório público](../.sdd/evidencias/regressao-final/publico/relatorio/index.html) · [Relatório da prévia](../.sdd/evidencias/regressao-final/prototype/relatorio/index.html) · [Motivos de pulo](../.sdd/evidencias/regressao-final/resumo-playwright.json)

Na rodada concorrente, o teste de compactação e ordem da galeria excedeu o limite de 30 s durante a execução da matriz responsiva, sem chegar a uma asserção divergente. O mesmo teste passou em 8,1 s, com o limite padrão, em um worker isolado e no mesmo build. Registrar a intermitência ao avaliar a estabilidade da matriz completa. [Reteste](../.sdd/evidencias/regressao-final/galeria-reteste/relatorio/index.html)

## Docker e visibilidade editorial

- O build público retornou 200 nas oito rotas geradas e nos 28 ativos vinculados verificados. O sitemap lista as oito rotas e a 404 responde com `noindex, follow`. As rotas restritas retornaram 404, os artigos de revisão ficaram fora do HTML e do JavaScript públicos e o pacote omitiu os retratos demonstrativos.
- A prévia retornou 200 nas quinze rotas e nos 38 ativos vinculados verificados. A 404 tem `noindex, nofollow`, o sitemap está vazio e `robots.txt` bloqueia o rastreamento. As cinco rotas condicionais, os dois artigos em revisão e os dez retratos demonstrativos estão presentes. [Matriz HTTP e de ativos dos dois builds](../.sdd/evidencias/regressao-final/docker-http.json)

## Comparação visual e acessibilidade

- Foram verificadas 58 capturas em Chromium, com a Home nas oito combinações de largura e altura da linha de base e as demais páginas em 390 e 1440 px. A inspeção registrou uma H1 por página, zero rolagem horizontal e zero exceções JavaScript ou ativos locais com falha nas páginas medidas. [Comparativo móvel](../.sdd/evidencias/regressao-final/comparativos/home-390.png) · [Comparativo desktop](../.sdd/evidencias/regressao-final/comparativos/home-1440.png) · [Inspeção](../.sdd/evidencias/regressao-final/inspecao-navegador.json)
- O primeiro viewport foi idêntico à linha de base nos tamanhos de 320 a 1024 px nos dois modos. Nas larguras de desktop, as diferenças visíveis acompanham a navegação por páginas, o destaque do item atual e o início do novo bloco editorial no recorte mais alto. Equipe aparece na prévia. [Medições nas oito larguras](../.sdd/evidencias/regressao-final/comparativos/comparacao.json)
- Nos dois modos, passaram a navegação por teclado da Home até Matrículas, foco visível, abertura e fechamento da FAQ, troca de foto e retorno à miniatura ao fechar o lightbox. Os dois links medidos no painel de Matrículas apresentaram contraste de 11,04:1 e 12:1. O HTML sem JavaScript respondeu nas 23 rotas elegíveis. As capturas foram feitas com movimento reduzido.
- O Orca 46.1 registrou no build público o link para o Instagram, a mensagem de cópia simulada e os estados da FAQ. Na galeria, anunciou o diálogo, o botão de fechar, a mudança para a segunda foto e o retorno à miniatura. O teste usou Chromium e AT-SPI em Xvfb privado, com a leitura automática da página desativada e a saída de fala registrada sem áudio. [Anúncios registrados](../.sdd/evidencias/regressao-final/orca-anuncios.txt)

## Desempenho móvel

As três amostras da Home pública usaram Chromium local em 390×844, CPU 4× mais lenta, latência de 150 ms, download de 200.000 B/s, upload de 93.750 B/s e cache desativado. Cada amostra usou um contexto novo, com terceiros bloqueados e observação de cinco segundos após o carregamento.

| Amostra | LCP | CLS |
| --- | ---: | ---: |
| 1 | 3,416 s | 0 |
| 2 | 1,600 s | 0,00237 |
| 3 | 1,644 s | 0 |

A mediana de LCP passou de 3,232 s na linha de base para 1,644 s nesta rodada. A primeira amostra ficou acima da referência móvel de 2,5 s. O maior CLS observado foi 0,00237, abaixo de 0,1. A dispersão do LCP mantém a necessidade de validação em carregamentos frios antes do aceite de desempenho. [Linha de base](../.sdd/10-plano-testes.md) · [Medições desta rodada](../.sdd/evidencias/regressao-final/performance-mobile.json)

## Parecer G5

Elessandro / EPMDEVTECH aprovou em conversa, em 2026-12-03, o ajuste do teste de 404 e os resultados da regressão integrada da TASK-035. O parecer se refere à entrega local identificada acima. A rodada concorrente da prévia e a amostra de LCP acima da referência seguem registradas para a preparação do candidato a release.
