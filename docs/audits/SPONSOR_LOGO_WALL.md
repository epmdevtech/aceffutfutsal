# Inventário interno do mural de apoiadores

## Linha de base

Na `develop` em `adabd59`, `src/data/sponsors.ts` lista 14 registros com `isConfirmed: false`. `SponsorsSection.tsx` mostra nome, perfil, segmento, estado e nota de cada registro. A seção usa `#patrocinadores` e o botão de contato aponta para `#matricula`. O teste de home espera os links antigos. A mudança precisa testar o comportamento por estado de publicação.

A busca em `public/` e em `/home/elessandro/Imagens/aceffutsal` encontrou o escudo da ACEFF e fotos institucionais. Nenhum arquivo dedicado de marca dos apoiadores foi localizado. Logotipos presentes em fotos de uniformes ficam no contexto fotográfico.

O Chromium capturou a seção a 375, 390, 768, 1024, 1366 e 1920 px na prévia Docker em `localhost:5219`. Em cada largura houve HTTP 200, zero imagens na seção e 14 links, contando o CTA. As capturas da versão anterior estão em `/tmp/aceff-task006-adabd59/`. Os três testes Vitest legados de inventário passaram.

## Referências para validação

| Entrada interna | Fonte para conferência |
| --- | --- |
| Sicredi Progresso | [Sicredi Progresso PR/SP](https://www.sicredi.com.br/coop/progresso-prsp/sobre-cooperativa/) |
| Vertys Solar Group | [Vertys Group](https://vertysgroup.com/) |
| Primato Cooperativa Agroindustrial | [Primato Cooperativa](https://www.primato.com.br/) |
| SMEL Toledo | [Secretaria de Esportes e Lazer](https://www.toledo.pr.gov.br/secretarias/secretaria_esportes_lazer) |
| Farmácia Panorama Toledo | [Farmácia Panorama](https://farmaciapanorama.com.br/nossas-lojas) |
| Omegasat Tecnologia e Segurança | [Omegasat](https://omegasat.com.br/quem-somos/) |
| Mottin, Gafuri, Meio Este, Guidi, Gol Design, Jozinho Lopasso, Mão de Concha e Dalton Scherer | Há referências no inventário legado. Destino oficial e arquivo de marca ainda precisam de validação |

A existência de uma página oficial identifica uma fonte de conferência. Para cada marca, ainda faltam confirmação de vínculo com a ACEFF, permissão de publicação e versão autorizada do logotipo. O protótipo adotará fallback tipográfico por padrão para registros sem mídia aprovada.

## Refinamento aplicado

A seção usa a mesma decisão de publicação no React e no HTML pré-renderizado. O build padrão recebe apenas as marcas autorizadas e mostra o CTA quando a lista está vazia. A demonstração é identificada, gera um diretório separado e só exibe nomes de referências pendentes, sem logotipos ou destinos comerciais. Foram retirados badges cadastrais, segmentos, notas internas, ícones decorativos e links repetidos.

A grade usa superfícies brancas e caixas de altura fixa com imagens sem corte. O nome da marca é o fallback para a ausência de arquivo ou falha de carregamento. O CTA “Seja um apoiador” mantém o fluxo de contato existente em `#matricula`. [DESIGN-003](../../specs/DESIGN-003-mural-apoiadores.md)

## Validação local e limites

- Lint, Prettier, TypeScript, auditoria de design, validação de conteúdo e os builds padrão e demonstrativo passaram.
- Vitest aprovou 42 testes, seis do mural. Os casos sintéticos cobrem autorização, exclusão de inativos, links HTTPS, mídia aprovada e fallback.
- A suíte Playwright do build padrão aprovou 81 casos. As nove instâncias ignoradas são o caso exclusivo da demonstração em cinco projetos e a repetição das larguras adicionais em quatro projetos.
- O Playwright conferiu SSG e bundle de produção sem os registros pendentes, CTA por teclado, nome, link, dimensões e carregamento de SVG sintético. O SVG pertence ao teste e não é publicado.
- O contraste calculado a partir dos tokens aplicados é de 12,00:1 para o texto do CTA, 15,92:1 para os nomes sobre branco e 4,97:1 para o texto secundário sobre a superfície suave. O bordô do foco sobre a superfície suave atinge 11,05:1. A verificação por teclado confirmou foco visível e ativação do CTA e do link sintético.
- O teste exclusivo da demonstração confirmou 14 referências, sinalização de protótipo, `noindex`, ausência de links e mídia nas referências e ausência de overflow e gradientes na grade.
- O build no Docker e a resposta HTTP 200 da prévia na porta 5219 foram verificados. O Wrangler 3.114.17 concluiu o dry-run com a configuração corrente. Nenhum deploy foi executado.
- A versão de produção não adicionou requisições de logotipos com o inventário atual. O JavaScript gerado passou de 437,84 kB para 433,90 kB e o CSS de 27,52 kB para 27,96 kB, antes de compressão. Esta medição é de tamanho dos arquivos, sem aferição de Web Vitals.
- O workflow Quality inclui o teste demonstrativo separado. O G5 foi aprovado para integração na `develop`. A conferência de marcas reais depende do recebimento e aprovação dos arquivos. [TASK-006](../../tasks/TASK-006-mural-apoiadores.md) · [REV-005](../../reviews/REV-005-mural-apoiadores.md)

## Comparação visual

As capturas pareadas comparam o build de `adabd59` ao modo demonstrativo com as mesmas referências, no mesmo Chromium e nas mesmas dimensões. O recorte isola a seção para deixar o cabeçalho fixo fora das duas imagens. Os pares estão em `/tmp/aceff-task006-result/comparacao-{largura}.png`.

| Largura | Colunas da demonstração |
| --- | --- |
| 375 px | 2 |
| 390 px | 2 |
| 768 px | 3 |
| 1024 px | 4 |
| 1366 px | 4 |
| 1920 px | 5 |

Os nomes passaram de listagens com credenciais e notas internas a células de peso visual equivalente. O CTA permanece no fecho da seção e usa a âncora de contato existente. A comparação usa fallback tipográfico. Proporção e navegação de marcas com arte foram exercitadas com o SVG sintético dos testes.
