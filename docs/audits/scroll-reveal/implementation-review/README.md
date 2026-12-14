# QA do piloto de Scroll Reveal

O piloto usa o mesmo controlador nativo para os alvos da Home. A abertura anima apenas um arco tático no desktop. A apresentação revela texto e foto e o resumo dos polos escalona as entradas quando os dois itens chegam juntos. A correção em Home e Matrículas protege os observadores do retorno ao topo e do mapa. [SPEC-045](../../../../specs/SPEC-045-piloto-scroll-reveal.md) · [Guia de uso](../../../DESIGN_SYSTEM.md#scroll-reveal-na-home)

## Arquivos da implementação

| Área | Responsabilidade |
| --- | --- |
| [Rotas](../../../../src/app/routes.tsx) e [controlador](../../../../src/lib/scroll-reveal.ts) | Uma instância por raiz ativa, preparação após registro, remoção de alvos revelados, foco, fragmentos, preferência reduzida, falha e desmontagem |
| [CSS de movimento](../../../../src/styles/scroll-reveal.css) | Duração, deslocamento, máscara, traço e escalonamento, com estados no CSS habilitados somente quando a preferência permite |
| [Hero](../../../../src/features/home/HeroSection.tsx), [Home](../../../../src/features/home/HomePage.tsx) e [polos](../../../../src/features/home/HomeLocations.tsx) | Alvos declarativos do piloto. Links e fotografia principal continuam fora das entradas |
| [Voltar ao topo](../../../../src/components/layout/BackToTop.tsx) e [mapa](../../../../src/features/home/LocationMap.tsx) | Proteções locais sem misturar os observadores dos controles com o controlador do piloto |
| [Playwright](../../../../tests/e2e/scroll-reveal.spec.ts) | Regressão dos gatilhos, controles e recuperação em mobile e desktop |

## Build e testes

O build-base reconstruiu `ddb4d65`. Ambos os candidatos foram gerados com Node 22.23.1, pnpm 10.33.0 e Vite 6.4.6 a partir das dependências locais. Os atributos de imagem e os arquivos que o browser pode escolher para a Hero e a seção institucional coincidem com o build-base nos dois modos. Os manifests registram o SHA-256 dos três artefatos. [Paridade dos builds](paridade-do-build.json)

| Comando | Resultado |
| --- | --- |
| `pnpm lint`, `pnpm format:check`, `pnpm typecheck`, `pnpm audit:design` | Aprovados |
| `pnpm test` | 63 testes aprovados |
| `pnpm build` e `pnpm build:prototype` | Aprovados. O público tem oito URLs no sitemap. O sitemap da prévia permanece vazio |
| Playwright do piloto em 390 e 1366 px | 11 casos aprovados. Os 9 pulos correspondem a projeções repetidas de casos direcionados a apenas um dos dois tamanhos |
| `pnpm test:e2e --workers=4 --reporter=dot` | Build público com 373 casos aprovados e 97 pulados |
| `ACEFF_PROTOTYPE=1 pnpm test:e2e --workers=4 --reporter=dot` | Prévia com 377 casos aprovados e 93 pulados |

## Zoom e histórico

O zoom do próprio Chromium chegou a 200%, com viewport efetiva de 640 × 468. O documento manteve 640 px de largura e o CTA da Hero conservou o indicador de foco. Na navegação real para Sobre e de volta à Home, o navegador restaurou a posição de 778 px. O perfil de automação recarregou o documento, e a introdução já visível ficou em repouso. O ensaio com `pageshow` persistido simulado conservou uma única entrada. [Dados de zoom e histórico](zoom-historico.json)

O Orca anunciou o CTA da Hero, a região e o título da apresentação, o link para Sobre e o CTA dos polos. A navegação por teclado confirmou foco e opacidade final no bloco ao receber foco. [Registro de anúncios](orca.txt)

## Matriz visual

As oito rotas públicas responderam HTTP 200 nos 48 cenários. O documento manteve a largura da viewport, cada rota teve um H1 e nenhum alvo visível na abertura ficou preparado. A checagem adicional da Home passou em 844 × 390 e 2560 × 1080. A máscara aparece no desktop e vira uma entrada por opacidade no celular. O link para Sobre permanece acessível durante as duas transições. [Dados da matriz](viewports.json) · [Entrada desktop](1440x900-entrada.png) · [Repouso desktop](1440x900-repouso.png) · [Entrada mobile](390x844-entrada.png) · [Repouso mobile](390x844-repouso.png)

O vídeo registra o arco da Hero, a entrada da apresentação e a chegada aos polos acionados no build. [Gravação do piloto](piloto-desktop.webm)

## Container local para revisão

A primeira prévia em localhost:5219 serviu o build `prototype` validado no G4 a partir de uma montagem somente leitura. O Chromium confirmou o traço e a máscara no desktop, a entrada por opacidade no celular e o estado estático com movimento reduzido. O CTA permaneceu ligado a `/matriculas`. [Registro da primeira verificação](container-local.json)

## Desempenho de laboratório

A primeira rodada alternou base e candidato três vezes por rota e perfil, com a mesma versão do Chromium, cache frio e origens externas isoladas. O mobile usa 412 × 823, DPR 1,75, CPU desacelerada em 4×, latência de 150 ms e download de 200.000 B/s. As colunas mostram medianas. [Dados de carga e rolagem](desempenho.json)

| Rota | LCP móvel base → piloto | LCP desktop base → piloto | CLS móvel / desktop | Requisições móvel / desktop |
| --- | ---: | ---: | ---: | ---: |
| Home | 1,704 → 1,744 s | 0,440 → 0,420 s | 0,00233 / 0,01155 | 8 / 18 |
| Matrículas | 0,840 → 0,844 s | 0,340 → 0,340 s | 0 / 0,00599 | 5 / 6 |
| Notícias | 2,700 → 1,880 s¹ | 0,368 → 0,360 s | 0,06809 / 0,04341 | 7 / 7 |

¹ A capa foi o candidato a LCP do build-base e o H2 foi o último candidato observado na janela curta do piloto. A comparação final de Notícias usa a janela estendida.

O reteste móvel usou cinco pares por rota e uma janela de observação de 2,2 s após as fontes. O elemento de LCP coincidiu nas dez amostras de cada rota. A Home teve mediana de **1,676 s na base e 1,688 s no piloto**, com intervalos de 1,560–1,724 s e 1,660–1,848 s. Notícias teve **2,688 s na base e 2,680 s no piloto**, mantendo a capa como LCP e o valor acima da referência de 2,5 s nos dois builds. [Amostras do reteste](reteste-lcp.json)

O JavaScript transferido subiu de 127.212 para 128.461 bytes, um acréscimo de 1.249 bytes. As três rotas mantiveram as mesmas contagens de requisições e as mesmas medianas de CLS nos dois perfis. No ensaio de rolagem móvel de 90 quadros, o P95 do intervalo entre quadros ficou em 16,8 ms na base e 16,7 ms no piloto, com zero tarefas longas nesta amostra. Em seis ciclos de navegação React entre Home e Sobre, a saída da Home sempre deixou zero alvos preparados. Em Sobre, os dois builds mantiveram 299 nós DOM e 178 listeners. O heap cresceu nos dois ensaios e terminou em 3,56 MB na base e 3,60 MB no candidato. Esses resultados descrevem a sessão medida. INP de campo e fluidez em dispositivo físico continuam sem medição.

Para repetir a rodada inicial, sirva o build-base e o candidato em endereços de loopback distintos, ambos na porta estrita 5219. Use o diretório do repositório e um destino novo para a coleta:

```bash
node docs/audits/scroll-reveal/implementation-review/compare-pilot.cjs \
  http://127.0.0.6:5219 http://127.0.0.7:5219 /tmp/aceffut-task049-qa
```

## Reteste das correções do G5

Em 2026-12-14, os seis novos testes falharam no container anterior pelos motivos identificados na revisão. O candidato corrigido conclui a revelação no próprio evento de fragmento, preserva a Home na ausência das APIs de inicialização e mantém endereços e links quando a medição do mapa falha.

O Playwright executou `scroll-reveal.spec.ts`, `home.spec.ts` e `prerender.spec.ts` em 390 e 1366 px contra builds servidos na porta 5219 de loopback. Cada modo teve 51 casos aprovados, 15 pulos previstos e zero falhas. Também passaram lint, formato, tipos, auditoria de design, 63 testes unitários e os dois builds. O parecer independente reexecutou oito cenários em cada build com jsdom. O novo bundle da prévia contém mais 152 bytes em relação ao primeiro piloto. [Manifestos e resultados do reteste](reteste-g5.json)

A [prévia em localhost:5219](http://localhost:5219/) serve o candidato corrigido. O Chromium confirmou a versão do JavaScript, os efeitos de desktop e celular, movimento reduzido e a conclusão da entrada no evento nativo de fragmento. O container anterior foi preservado para recuperação. [Registro da prévia atual](container-g5.json)
