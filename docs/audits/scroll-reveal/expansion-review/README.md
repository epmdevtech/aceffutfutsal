# Verificação da expansão de Scroll Reveal

A TASK-050 aplica o mapa do DESIGN-042. O piloto corrigido e aprovado no G5 da REV-046 é a referência visual e técnica. Os artefatos congelados do piloto ficam em `build/spec-045-g5-review/`. O candidato de revisão foi gerado em `dist` e `build/prototype`. [SPEC-046](../../../../specs/SPEC-046-expansao-scroll-reveal.md) · [TASK-050](../../../../tasks/TASK-050-expansao-scroll-reveal.md)

## Reteste do G5

O candidato corrigido da REV-047 tem parecer independente favorável, aceite humano e está em `http://localhost:5219`. As oito rotas públicas preservaram as entradas de referência, e as quinze rotas da prévia foram conferidas novamente. O reteste verificou o estado imediato na primeira dobra de Matrículas com fonte atrasada, o foco de Imprensa e FAQ e os controles com falhas em APIs do navegador. O zoom de 200% e a restauração pelo cache de histórico também foram repetidos no build corrigido. As suítes completas passaram em 408 casos públicos e 414 na prévia, com 63 testes do Vitest aprovados. [Parecer e aceite](../../../../reviews/REV-047-expansao-scroll-reveal.md) · [Reteste](g5/reteste.json) · [Matriz pública](g5/rotas-publico.json) · [Matriz da prévia](g5/rotas-prototype.json) · [Zoom e histórico](g5/zoom-historico.json) · [Container atual](g5/container.json)

### Desempenho do build corrigido

Três pares de medições compararam os candidatos inicial e corrigido da expansão em Galeria, Matrículas e Notícias. O número de requisições se manteve nas três rotas, com acréscimo de até 317 bytes por página. O CLS permaneceu abaixo de 0,006 em todos os cenários ensaiados. Na rodada inicial, a mediana de LCP móvel de Notícias passou de 2.736 para 2.860 ms. Cinco pares adicionais registraram faixas sobrepostas e mediana de 3.032 ms no candidato inicial e 2.952 ms no corrigido. A mesma capa foi o último candidato a LCP. O início da requisição e o instante de pintura variaram nos dois artefatos. O LCP móvel de Notícias segue acima da referência de 2,5 s em laboratório. [Medições pareadas](g5/desempenho.json) · [Diagnóstico da capa de Notícias](g5/reteste-lcp-noticias.json)

## Cobertura visual

Capturas do build público em 390 × 844 e 1440 × 900. A primeira imagem registra uma animação iniciada pelo deslocamento da página a partir do topo. A segunda mostra a mesma posição após a entrada terminar. [Matriz pública](rotas-publico.json) · [Matriz da prévia](rotas-prototype.json)

| Página | Celular | Desktop |
| --- | --- | --- |
| Home | [Entrada](capturas/home-390x844-entrada.jpg) · [Repouso](capturas/home-390x844-repouso.jpg) | [Entrada](capturas/home-1440x900-entrada.jpg) · [Repouso](capturas/home-1440x900-repouso.jpg) |
| Sobre | [Entrada](capturas/sobre-390x844-entrada.jpg) · [Repouso](capturas/sobre-390x844-repouso.jpg) | [Entrada](capturas/sobre-1440x900-entrada.jpg) · [Repouso](capturas/sobre-1440x900-repouso.jpg) |
| Formação | [Entrada](capturas/formacao-390x844-entrada.jpg) · [Repouso](capturas/formacao-390x844-repouso.jpg) | [Entrada](capturas/formacao-1440x900-entrada.jpg) · [Repouso](capturas/formacao-1440x900-repouso.jpg) |
| Galeria | [Entrada](capturas/galeria-390x844-entrada.jpg) · [Repouso](capturas/galeria-390x844-repouso.jpg) | [Entrada](capturas/galeria-1440x900-entrada.jpg) · [Repouso](capturas/galeria-1440x900-repouso.jpg) |
| Notícias | [Entrada](capturas/noticias-390x844-entrada.jpg) · [Repouso](capturas/noticias-390x844-repouso.jpg) | [Entrada](capturas/noticias-1440x900-entrada.jpg) · [Repouso](capturas/noticias-1440x900-repouso.jpg) |
| Artigo público | [Entrada](capturas/noticias-metodologia-iniciacao-ao-rendimento-390x844-entrada.jpg) · [Repouso](capturas/noticias-metodologia-iniciacao-ao-rendimento-390x844-repouso.jpg) | [Entrada](capturas/noticias-metodologia-iniciacao-ao-rendimento-1440x900-entrada.jpg) · [Repouso](capturas/noticias-metodologia-iniciacao-ao-rendimento-1440x900-repouso.jpg) |
| Apoiadores | [Entrada](capturas/apoiadores-390x844-entrada.jpg) · [Repouso](capturas/apoiadores-390x844-repouso.jpg) | [Entrada](capturas/apoiadores-1440x900-entrada.jpg) · [Repouso](capturas/apoiadores-1440x900-repouso.jpg) |
| Matrículas | [Entrada](capturas/matriculas-390x844-entrada.jpg) · [Repouso](capturas/matriculas-390x844-repouso.jpg) | [Entrada](capturas/matriculas-1440x900-entrada.jpg) · [Repouso](capturas/matriculas-1440x900-repouso.jpg) |

Na Galeria o ensaio registra `aceff-reveal-in` no celular e `aceff-reveal-scale` no desktop. O movimento em Apoiadores usa a opacidade do traço do quadro de patrocínio. O divisor de Equipe fica no fechamento da seção. O conteúdo condicional usa seus títulos ou resumos e permanece imediato onde cabe na primeira dobra.

Os alvos de Projetos sociais e Trajetórias ficaram na dobra inicial nas duas larguras de referência. Em Conquistas, a sonda registrou uma entrada no celular e o repouso inicial no desktop. As oito rotas públicas dispararam entradas nas duas larguras. [Resultados por rota](rotas-prototype.json)

## Container do candidato inicial

A verificação do candidato inicial confirmou os hashes de CSS e JS entregues por HTTP e percorreu as 15 rotas em 390 × 844 e 1440 × 900. As duas larguras registraram entradas na apresentação institucional, em Conquistas, Projetos sociais, Notícias, Galeria, Apoiadores e polos da Home. [Registro do container](container.json) · [Rotas](rotas-container.json) · [Seções da Home](secoes-home-container.json)

## Acessibilidade e interação

- O Chromium completo restaurou Sobre pelo BFCache com `pageshow.persisted` verdadeiro, na posição vertical de 1.685 px e com o mesmo contador de uma entrada. O zoom nativo de 200% verificou presença, foco onde aplicável e reflow nas oito rotas públicas. [Registro de zoom e histórico](zoom-historico.json)
- O Orca anunciou o botão da miniatura e o de fechamento do lightbox no Chromium em X11. Foram conferidos o repouso da imagem no evento de foco, a devolução do foco após Escape, a chegada ao link de Imprensa e a abertura do FAQ por teclado. [Registro de anúncios](orca.txt)
- A suíte inclui navegação por fragmento, ausência e falhas do observador, mudança da preferência de movimento, limite entre lotes concorrentes de miniaturas, troca de filtros, reapresentação dos resultados, igualdade das tags estáticas e foco de retorno do lightbox. [Regressão do piloto](../../../../tests/e2e/scroll-reveal.spec.ts) · [Regressão da expansão](../../../../tests/e2e/scroll-reveal-expansion.spec.ts)
- A capa da notícia destacada podia medir 0 × 0 antes da decodificação, posicionando temporariamente o título de Imprensa em 783 px na abertura desktop. A largura e a proporção conhecidas reservam a caixa de 320 × 400 px durante o carregamento, mantendo a mídia na sua posição final e o título em 994 px na primeira medição. A regressão atrasa deliberadamente a resposta da capa.

## Regressão

Lint, formatação, tipagem, auditoria de design, os dois builds e os 63 testes do Vitest passaram. No Playwright, o build público passou em 400 casos na suíte e em um caso no reteste `--last-failed` do simulador de concorrência da Galeria. A correção do simulador usou o mesmo artefato público. A prévia combinada passou em 404 casos. Os casos específicos de outros modos ou viewports somaram 169 exclusões no público e 166 na prévia. [Registro das verificações](verificacoes.json)

## Desempenho de laboratório

O Chromium comparou oito rotas públicas, Notícias na prévia e as sete rotas condicionais com o piloto, em cache frio. O perfil móvel usou 412 × 823, DPR 1,75, CPU com desaceleração de 4×, latência de 150 ms e download de 200.000 B/s. O desktop usou 1440 × 900. Após a amostra inicial, foram registrados três pares adicionais para Sobre e Notícias no build público. A observação de Notícias durou 2.200 ms após a carga para incluir o último candidato a LCP. [Amostras públicas](desempenho-publico.json) · [Amostras da prévia](desempenho-previa.json) · [Reteste pareado](reteste-lcp-publico.json)

| Página e perfil público | LCP do piloto → expansão | CLS do piloto → expansão | Último candidato a LCP |
| --- | ---: | ---: | --- |
| Sobre, celular | 2.516 → 2.500 ms | 0,00643 → 0,00643 | Retrato dos idealizadores |
| Sobre, desktop | 360 → 276 ms | 0,00409 → 0,00409 | Retrato dos idealizadores |
| Notícias, celular | 2.596 → 2.584 ms | 0,06809 → 0,00000 | Capa da notícia destacada |
| Notícias, desktop | 348 → 308 ms | 0,04341 → 0,00012 | Capa da notícia destacada |

As medianas são dos três pares adicionais. A referência de 2,5 s foi superada em Notícias no móvel nos dois builds de comparação. O reteste encontrou a mesma capa e medianas próximas. No candidato, o maior CLS registrado entre as rotas ensaiadas foi 0,03972. O número de requisições locais foi igual em todos os pares da amostra inicial. O maior acréscimo de transferência por página foi de 938 bytes. [Amostras públicas](desempenho-publico.json) · [Amostras da prévia](desempenho-previa.json) · [Reteste pareado](reteste-lcp-publico.json)

Na rolagem móvel de laboratório pela Home, 90 quadros por build deram P95 de 16,8 ms, com zero tarefas longas capturadas durante o percurso. O candidato registrou 14 entradas e o piloto registrou quatro. Ao fim de seis ciclos de navegação com coleta de lixo, a contagem permaneceu em um documento e o heap medido foi de 2,75 MB no candidato e 2,74 MB no piloto. As métricas de campo aguardam amostra do candidato. [Rolagem e memória](desempenho-publico.json)

## Método

A sonda de layout usa 320 × 568, 390 × 844, 768 × 1024, 1024 × 768, 1440 × 900 e 1920 × 1080 para o build público. Os dois tamanhos de referência percorrem também o catálogo de prévia. São coletados estados, elementos visíveis da primeira dobra, diretiva de indexação, recursos locais e retorno 404 das rotas condicionais no público. Há ensaios sem JavaScript, com JavaScript atrasado, sem espaço para rolagem e com movimento reduzido. As requisições externas são isoladas para as medições locais.

Para reproduzir as capturas com o piloto e o candidato servidos em origens locais distintas na porta cadastrada, execute os comandos abaixo. Substitua as origens pelas que estiver usando.

```bash
node docs/audits/scroll-reveal/expansion-review/verify.cjs http://127.0.0.6:5219 /tmp/aceffut-expansao publico http://127.0.0.5:5219
node docs/audits/scroll-reveal/expansion-review/verify.cjs http://127.0.0.7:5219 /tmp/aceffut-expansao prototype
node docs/audits/scroll-reveal/expansion-review/measure.cjs http://127.0.0.5:5219 http://127.0.0.6:5219 /tmp/desempenho-aceffut.json
```
