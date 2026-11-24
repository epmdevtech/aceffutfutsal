# Auditoria da refatoração visual do mural da ACEFF

Data da inspeção: 2026-11-24. Linha de base: `develop` em `3335a08`. [TASK-007](../../tasks/TASK-007-vitrine-de-apoiadores.md) · [SPEC-004](../../specs/SPEC-004-vitrine-de-apoiadores.md)

## Diagnóstico

O HTML público tem o título e o CTA para `#matricula`, sem marcas elegíveis. A demonstração exibe 14 referências em texto. No componente `SponsorsSection.tsx`, a combinação de fundo branco por célula, altura fixa, contorno e espaçamento de 1 px sobre a cor da borda dá aparência de tabela. A última linha incompleta deixa exposto o fundo da grade. O título e o aviso da demonstração também ocupam uma faixa própria.

Foram inspecionados `public/`, os caminhos de imagem usados pelo código e `/home/elessandro/Imagens/aceffutsal`. Não há `src/assets` no checkout. O escudo que a home já usa é `public/images/brand/logo.webp` (150 × 150). O diretório externo contém fotos institucionais e `ptrocinadores.jpeg` (2250 × 1500), a referência do Manchester City. As fotos de uniformes permanecem como registro fotográfico.

## Referência e proposta

A composição de referência concentra o título, as marcas e o escudo em uma única superfície. A versão aprovada usa `Surface #F7F5F5`, bordô `#700C12` no título e no CTA, moldura neutra `#E4DCDD` e o escudo existente na base. Flexbox centraliza as linhas completas e incompletas, com duas marcas por linha no mobile, três a quatro no tablet e cinco no desktop. [DESIGN-004](../../specs/DESIGN-004-vitrine-de-apoiadores.md)

O contraste calculado é 11,05:1 entre bordô e superfície, 4,97:1 entre texto secundário e superfície e 12,00:1 entre texto branco e CTA bordô.

## Inventário e proveniência

As quatro identidades com arquivos obtidos estão em `/tmp/aceff-task007-before/`. Foi verificada a integridade dos PNGs, dimensões e transparência. As origens permitem identificar a arte e avaliar a variante. Os 14 vínculos continuam com status `pending` no inventário da ACEFF, e a autorização de uso institucional não está registrada para nenhuma das artes. A versão do Sicredi é da marca sistêmica e requer validação de adequação à cooperativa Progresso PR/SP.

A prévia local de revisão usa as artes oficiais coloridas da Vertys, Primato e Omegasat, com identificação de demonstração e sem links comerciais. As artes ficam em `build/sponsor-input`, fora do diretório público. A arte sistêmica do Sicredi ficou fora da prévia até validar aplicação e correspondência à cooperativa. A denominação Vertys Solar Group no inventário aguarda confirmação, pois o arquivo atual usa Vertys Energy Group.

| Referência | Evidência e situação do arquivo |
| --- | --- |
| Sicredi Progresso PR/SP | PNG RGB transparente 710 × 210 do ZIP preferencial do Sicredi. A norma de reserva em fundos de outras cores exige conferência. [Guia e downloads](https://marca.sicredi.com.br/logo/) · [Cooperativa](https://www.sicredi.com.br/coop/progresso-prsp/sobre-cooperativa/) |
| Vertys | PNG transparente 169 × 40. O arquivo institucional traz “VERTYS ENERGY GROUP”. Confirmar se esta é a marca e a versão que a ACEFF usa. Solicitar arte maior e opção para fundo escuro se aplicável. [Site](https://vertysgroup.com/) · [PNG](https://vertysgroup.com/uploads/logo-vertys.png) |
| Primato Cooperativa Agroindustrial | PNG colorido transparente 1374 × 804 da área de downloads. A arte ocupa 1280 × 492 dentro do arquivo. Validar versão autorizada para a superfície final. [Downloads](https://www.primato.com.br/downloads/) · [PNG](https://www.primato.com.br/site/uploads/rar/20250617184643-logo-primato.png) |
| SMEL Toledo | Página oficial identifica a Secretaria. Solicitar a assinatura institucional aprovada para essa aplicação. [Prefeitura de Toledo](https://www.toledo.pr.gov.br/secretarias/secretaria_esportes_lazer) |
| Farmácia Panorama Toledo | Página pública de lojas identificada. O acesso direto pelo terminal falhou na verificação do certificado. Solicitar PNG transparente ou SVG oficial. [Lojas](https://farmaciapanorama.com.br/nossas-lojas) |
| Mottin Materiais Elétricos | Perfil fornecido inacessível nesta consulta. Solicitar PNG transparente ou SVG oficial. [Perfil informado](https://www.instagram.com/mottinmateriaiseletricos/) |
| Gafuri Materiais de Construção | Perfil fornecido inacessível nesta consulta. Solicitar PNG transparente ou SVG oficial. [Perfil informado](https://www.instagram.com/gafurimateriaisdeconstrucao/) |
| Meio Este Insumos Agrícolas | Perfil fornecido inacessível nesta consulta. Solicitar PNG transparente ou SVG oficial. [Perfil informado](https://www.instagram.com/meioesteinsumosagricolas/) |
| Omegasat | PNGs transparentes colorido e branco, ambos 311 × 46, usados no cabeçalho e rodapé oficiais. [Site](https://omegasat.com.br/quem-somos/) · [Colorido](https://omegasat.com.br/wp-content/themes/omegasat/images/logo.png) · [Branco](https://omegasat.com.br/wp-content/themes/omegasat/images/logo-footer.png) |
| Guidi Agropecuária | Perfil fornecido inacessível nesta consulta. Solicitar PNG transparente ou SVG oficial. [Perfil informado](https://www.instagram.com/guidiagropecuaria/) |
| Gol Design Comunicação | Perfil fornecido inacessível nesta consulta. Confirmar grafia da marca e solicitar PNG transparente ou SVG oficial. [Perfil informado](https://www.instagram.com/goldesigncomunicacao/) |
| Jozinho Lopasso | Perfil fornecido inacessível nesta consulta. Confirmar a identidade que deve aparecer e se existe arte oficial. [Perfil informado](https://www.instagram.com/jozinholopasso/) |
| Mão de Concha | Perfil fornecido inacessível nesta consulta. Confirmar a assinatura comercial e solicitar PNG transparente ou SVG oficial. [Perfil informado](https://www.instagram.com/maodeconcha/) |
| Dalton Scherer | Perfil fornecido inacessível nesta consulta. Confirmar a identidade que deve aparecer e se existe arte oficial. [Perfil informado](https://www.instagram.com/dalton.scherer/) |

## Implementação e comparação

O componente `SponsorsSection.tsx` substitui células, divisor e título administrativo por moldura, escudo e uma lista flexível de artes. O schema e o pipeline de build verificam origem, variante, formato e dimensões, filtram a publicação e copiam as artes demonstrativas somente para o build local. SVGs usam carregamento como imagem e passam por verificações de conteúdo ativo e referências externas. A disponibilidade da arte controla a presença da marca.

Chromium capturou a seção nos dois builds em 320, 375, 390, 768, 1024, 1366, 1440 e 1920 px. São 16 arquivos da linha de base em `/tmp/aceff-task007-before/` e 16 arquivos do resultado em `/tmp/aceff-task007-after/`, com nomes `production-{largura}.png` e `demo-{largura}.png`. As artes decodificaram nas oito capturas demonstrativas. Na revisão visual, o desktop mostra as três marcas centralizadas em uma linha, e a captura a 320 px mostra a terceira centralizada na segunda linha. A versão pública apresenta título, escudo e captação.

## Evidências e aceite

Lint, Prettier, TypeScript, auditoria estática de design e validação de conteúdo passaram. Vitest aprovou 44 casos, oito deles do mural. Os builds público e demonstrativo geraram quatro rotas estáticas e passaram pela validação de conteúdo. A suíte demonstrativa do Playwright carregou as três artes locais e verificou a geometria de 14 posições com uma imagem sintética em oito larguras. Isso confirmou 5/5/4 no desktop, com as linhas incompletas centralizadas.

As suítes públicas do Playwright passaram com 81 testes no cenário Instagram e 81 no cenário WhatsApp sintético. Em cada execução, 14 casos de execução exclusiva ou complementar foram ignorados conforme a matriz. Os dois casos demonstrativos passaram na execução dedicada. As suítes conferiram o CTA por teclado, o foco, a ausência de artes pendentes no HTML, no JavaScript e no diretório público, e ausência de erros de página ou respostas 4xx nas imagens do mural.

- [x] Referência e código atual inspecionados.
- [x] Capturas do estado atual em oito larguras.
- [x] Origens e dimensões dos quatro ativos obtidos registradas.
- [x] Superfície clara aprovada e aplicada com título, moldura, escudo e CTA.
- [x] Capturas depois com três marcas reais na demonstração e sem marcas no build público.
- [x] Lint, formatação, tipos, Vitest, Playwright, validação de conteúdo e builds locais.
- [ ] Validação visual com quantidade suficiente de artes confirmadas e compatíveis.
- [ ] Validação institucional de grafias, vínculos e permissões das artes de produção.

A composição completa permanece pendente de arquivos e confirmações da ACEFF.
