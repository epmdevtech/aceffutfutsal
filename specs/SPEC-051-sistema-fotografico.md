# SPEC-051 — Sistema fotográfico global e evolução do Masonry

```yaml
id: SPEC-051
title: Sistema fotográfico global e evolução do Masonry
status: verified
approved_at: 2026-12-17
owner: EPMDEVTECH
approvers: [Elessandro / EPMDEVTECH]
created: 2026-12-17
updated: 2026-12-17
discovery: DISC-046
design: DESIGN-047
adrs: [ADR-0002, ADR-0004]
tasks: [TASK-055, TASK-056]
```

## Contexto e objetivo

O inventário confirmou que a maior parte das fotografias usa cantos retos, enquanto o painel de categorias de Formação recorta a 12 px. A galeria completa já distribui fotos por colunas de alturas independentes e conserva a ordem do catálogo. Ela apresenta duas colunas em 390 px, usa gap de 10 px e depende do React para abrir o original. Evoluir essa galeria e estabelecer uma camada de apresentação que padronize o recorte, respeitando a composição de cada seção. [Inventário e baseline](../docs/audits/photography/README.md) · [Estudo visual aprovado](DESIGN-047-sistema-fotografico.md)

## Escopo

O piloto abrange a galeria completa, miniaturas, filtros e ampliação. A segunda etapa aplica o mesmo acabamento às fotos editoriais da Home, Sobre, Formação, Equipe, Notícias e demais superfícies elegíveis identificadas no inventário. A galeria resumida da Home conserva o mosaico. A Hero tática, escudos, logotipos, mapas, ícones e demais elementos não fotográficos são exceções. Preservar arquivos originais, elegibilidade, descrições e pontos focais aprovados. Migração de stack, novas páginas, novo acervo, troca de infraestrutura e publicação ficam fora do recorte. [DISC-046](DISC-046-sistema-fotografico.md) · [ADR-0002](../adr/0002-stack-frontend-ssg.md)

## Requisitos funcionais

| ID | Requisito |
| --- | --- |
| RF-01 | Centralizar o recorte em um token semântico de 8 px e na camada fotográfica compartilhada em React/CSS. Aplicá-lo à superfície que contém zoom e movimento. Preservar as variações de proporção e enquadramento por seção, os pontos focais e dimensões já disponíveis. |
| RF-02 | Evoluir `GalleryMasonry`, preservando IDs e sequência do inventário. Em `/galeria`, usar uma coluna abaixo de 640 px, duas entre 640 e 1023 px, três a partir de 1024 px e quatro a partir de 1440 px com largura útil de pelo menos 1168 px. Limitar a quantidade de colunas ao tamanho da seleção. Usar a mesma distância horizontal e vertical, de 12 px abaixo de 1024 px e 16 px a partir daí. Conservar os rasters em proporção natural, a leitura em topo crescente com desempate à esquerda e o espaço reservado no HTML estático. |
| RF-03 | Aplicar zoom de até 1,035 em cerca de 400 ms às fotos acionáveis, com contorno de foco independente. Aplicar Tilt de até 3° por eixo apenas na galeria completa com mouse preciso, hover e movimento permitido. Usar perspectiva de aproximadamente 1000 px, um agendamento de frame por interação e limpeza na saída, cancelamento, mudança de seleção ou viewport, abertura do modal e desmontagem. |
| RF-04 | Integrar o reveal por miniatura ao controlador existente, com alvos elegíveis abaixo da primeira dobra, entrada única e escalonamento limitado. Separar reveal, Tilt, recorte e zoom. Garantir estado visível por foco, destino direto, movimento reduzido e falha de API. [ADR-0004](../adr/0004-sistema-de-movimento.md) |
| RF-05 | Preservar os filtros, estado vazio e sequência do lightbox dos itens filtrados. Manter abertura da foto selecionada, proporção, ações anterior, próxima e fechar, setas, Escape, foco na origem e posição de rolagem. Cada miniatura publicada deve ter acesso ao arquivo no HTML inicial. O React aprimora a ativação comum para abrir o diálogo e preserva o acesso original se o diálogo falhar ou se JavaScript estiver desabilitado. |
| RF-06 | Preservar Hero geométrica, mosaico da Home, estrutura da linha do tempo de Notícias, moldura institucional do painel de Formação e as apresentações do escudo, patrocinadores, mapas e demais elementos funcionais. Em Formação, retirar a película da área fotográfica mantendo a informação em superfície sólida e o recorte aprovado no G2. |

## Requisitos não funcionais

| ID | Requisito |
| --- | --- |
| RNF-01 | WCAG 2.2 AA no recorte. Preservar textos alternativos autorizados, ordem visual e programática, foco visível, zoom de 200% e operação a 320 px. Fotografias estáticas não imitam controles. Toque, teclado, ausência de hover e movimento reduzido mantêm acesso integral às ações. |
| RNF-02 | Usar os derivados locais existentes, `srcset`, `sizes`, dimensões, decodificação e carregamento coerentes com cada contexto. Manter a prioridade das fotos candidatas a LCP e carregar originais para ampliação sob demanda. Verificar responsividade e estabilidade com cache frio. |
| RNF-03 | Preservar React/Vite, a geração estática, a configuração de deploy e os manifestos de dependências. Usar um controlador de reveal e feedback de Tilt apenas no elemento ativo. Sem loop de rolagem ou `will-change` permanente no conjunto de fotos. |
| RNF-04 | Comparar LCP, CLS, requisições, peso e custo de ativação sob condições pareadas. Compatibilidade e custo de Tilt devem ser exercitados com catálogos isolados de 1, 6, 12, 30 e pelo menos 50 itens. Se o efeito comprometer a resposta do grid, demonstrar o modo com Tilt desabilitado e levar a diferença registrada ao G5. |

## Critérios de aceite

| ID | Evidência exigida |
| --- | --- |
| CA-01 | Matriz antes/depois verifica raio de 8 px no recorte das famílias elegíveis em estilos computados. Fotografias mantêm proporção adequada, recortes, arquivos autorizados e disponibilidade. Registrar exceções de Hero, escudos, marcas e elementos funcionais. |
| CA-02 | Capturas e testes em 320×568, 390×844, 430×932, 768×1024, 1024×768, 1366×768, 1440×900, 1920×1080 e 2560×1080 confirmam colunas, gaps equivalentes, ordem de topo, proporção natural e ausência de overflow. A seleção de uma foto permanece legível. |
| CA-03 | Playwright confirma visibilidade sem JavaScript, DOM e navegação por teclado na mesma sequência, filtros, ampliação e retorno de foco e rolagem. Conferir fallback com diálogo indisponível, toque, movimento reduzido e ausência ou falha de IntersectionObserver. |
| CA-04 | Evidência mede aproximação sem mudança de caixa, resposta e retorno do Tilt, ausência de Tilt em toque/movimento reduzido e limpeza ao alternar filtros, sair da rota ou fechar o modal. Validar reveal por item fora da dobra, foco imediato e ausência de nova animação ao retornar às fotos reveladas. |
| CA-05 | Smoke e auditoria visual nas oito rotas públicas, nas rotas adicionais da prévia e na 404. Cobrir Hero, marcas, foco, reflow, enquadramentos, contrastes aplicáveis e amostra de leitor de tela. |
| CA-06 | Build público e de prévia, lint, tipos, testes unitários, Playwright e auditoria de design passam. Comparar Impeccable com a baseline e justificar avisos. Entregar matriz, capturas, evidências de interação e performance, exceções, limitações e guia de manutenção. |

## Plano de execução e verificação

1. **Piloto.** Evoluir galeria e recorte compartilhado em uma TASK. Verificar CA-02 a CA-04 em isolamento, com fotos existentes e volumes sintéticos em testes. Comparar o tratamento com o [DESIGN-047](DESIGN-047-sistema-fotografico.md#estudo-visual-para-g2).
2. **Aplicação global.** Após validar o piloto, integrar os componentes elegíveis de Home, Sobre, Formação, Equipe e Notícias em outra TASK. Preservar variantes e autoria. Verificar CA-01 e CA-05; rodar CA-06 no candidato integrado.
3. **Revisão.** Registrar resultados e ressalvas em review rastreável até esta SPEC. Submeter o candidato a aceite humano G5.

## Riscos e dependências

- A redução para uma coluna em 390 e 430 px torna cada miniatura mais larga. Comparar os arquivos de fato selecionados e os bytes servidos, evitando ampliar artificialmente derivados pequenos ou recorrer a todos os originais.
- Alterações de filtro e largura podem mudar posições entre colunas. Validar que a leitura e as ações sigam a ordem do catálogo mesmo durante atualização. O modo de prévia deve manter suas regras de elegibilidade.
- A linha do tempo e o Scroll Reveal são compartilhados com outras rotas. O reteste inclui a âncora de Notícias e o estado da Hero para detectar regressões.

## Submissão ao G3

Especificação submetida em 17/12/2026 após os aceites do [DISC-046](DISC-046-sistema-fotografico.md#aprovação-g1) e do [DESIGN-047](DESIGN-047-sistema-fotografico.md#aprovação-g2). O aceite humano da SPEC libera a preparação e execução da primeira TASK. A segunda segue após a validação do piloto.

Elessandro / EPMDEVTECH respondeu “aprovo” em 17/12/2026 ao pedido de aceite G3 para implementar e validar o piloto.

## Verificação do candidato

Piloto e aplicação global verificados. Elessandro / EPMDEVTECH aprovou o G5 do candidato local em 17/12/2026. [REV-052](../reviews/REV-052-sistema-fotografico.md#aceite-g5)
