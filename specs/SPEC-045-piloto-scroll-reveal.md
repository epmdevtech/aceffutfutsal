# SPEC-045 — Piloto de Scroll Reveal na Home

```yaml
id: SPEC-045
title: Piloto de Scroll Reveal na Home
status: verified
owner: EPMDEVTECH
approvers: [Elessandro / EPMDEVTECH]
approved_at: 2026-12-14
created: 2026-12-14
updated: 2026-12-14
discovery: DISC-041
design: DESIGN-041
adrs: [ADR-0002, ADR-0004]
supersedes: null
tasks: [TASK-049]
```

## 1. Contexto e objetivo

Validar na Home um sistema nativo reutilizável de Scroll Reveal. O piloto aplica o design aprovado a três seções e mede os efeitos sobre leitura, interação e desempenho. Também corrige a perda de conteúdo na Home e em Matrículas ao iniciar o React em um navegador sem `IntersectionObserver`. O baseline auditou oito rotas públicas e reproduziu a falha dos observadores existentes. [Discovery G1](DISC-041-scroll-reveal.md) · [Design G2](DESIGN-041-scroll-reveal.md) · [Dados de base](../docs/audits/scroll-reveal/README.md)

## 2. Escopo e não-objetivos

| Dentro do piloto | Fora do piloto |
| --- | --- |
| Controlador compartilhado em TypeScript, integração com o layout React e tokens e efeitos em CSS | Ativação de efeitos em páginas além da Home, exceto o tratamento da falha de observação em Matrículas |
| Arco da Hero, apresentação institucional e resumo dos polos da Home | Novas rotas, migração de framework e novas dependências |
| Proteção de `BackToTop` e `LocationMap` na ausência das APIs de observação | Mudanças de navegação, destinos de CTA, conteúdo, enquadramentos, fotos, tokens de cor ou tipografia |
| Regressão nos builds público e de prévia, evidências do piloto e guia breve de uso da API | Publicação, promoção de branch e extensão automática do piloto |

O restante do catálogo aprovado no DESIGN-041 orienta a expansão após a validação do piloto. Este recorte entrega apenas os efeitos usados pela Home e a infraestrutura compartilhada. Os testes nas demais rotas protegem o comportamento atual.

## 3. Requisitos funcionais

| ID | Requisito | Prioridade |
| --- | --- | --- |
| RF-01 | Declarar os alvos nos componentes existentes, com estados visuais em CSS e controle em TypeScript. O HTML pré-renderizado exibe conteúdo e decoração em repouso. Configuração desconhecida mantém o alvo nesse estado | must |
| RF-02 | Em carregamento inicial no topo e com largura a partir de 1024 px, animar uma vez o arco secundário das marcações de quadra por 420 ms. O contorno principal, H1, descrição, foto prioritária, faixa e CTA aparecem desde o primeiro quadro. Abaixo de 1024 px ou em movimento reduzido, o arco fica em repouso | must |
| RF-03 | Na apresentação da Home, o H2 e os dois parágrafos elegíveis usam Fade Up sincronizado. Em desktop, a entrada vertical é de 20 px em 520 ms. Abaixo de 1024 px, é de 10 px em 400 ms. A foto elegível recebe máscara angular da esquerda para a direita por 600 ms a partir de 1024 px e Fade In de 350 ms nas larguras menores. O link para Sobre permanece visível | must |
| RF-04 | Os resumos dos polos entram na ordem do DOM com Fade Up e intervalo de 80 ms no desktop ou 60 ms abaixo de 1024 px. A sequência inclui somente os itens que iniciam a entrada juntos. Um item que entra sozinho começa sem atraso adicional. O título e o link de Matrículas ficam disponíveis em todos os estados | must |
| RF-05 | Preparar somente alvos inteiramente abaixo da viewport inicial, com preferência de movimento habilitada e observação registrada. Preservar estado final para conteúdo inicial visível, destinos de âncora e candidatos a LCP. Disparar uma vez na primeira interseção, liberar o alvo e retirar os estilos temporários no repouso | must |
| RF-06 | Foco e navegação por fragmento concluem a entrada do alvo e de seus ancestrais preparados no próprio evento. Ativar movimento reduzido encerra entradas pendentes ou em curso. Rolar de volta, usar o retorno ao topo ou recuperar um documento do cache do histórico preserva alvos já concluídos | must |
| RF-07 | Manter no máximo um observador de revelação por raiz ativa, idempotente em Strict Mode. Liberar registros e listeners na desmontagem ou substituição da raiz. Mudanças de fragmento ou de URL dentro da mesma rota que conservem a raiz preservam entradas concluídas. Quando a inicialização falhar, exibir os alvos preparados e descartar os recursos | must |
| RF-08 | Proteger `BackToTop` e `LocationMap` caso o construtor ou o registro da interseção falhe. O retorno flutuante pode ficar recolhido. O mapa usa medição direta quando `ResizeObserver` estiver disponível. Sem medição, preservar endereços e links de rota. Com as APIs disponíveis, manter ativação tardia do mapa e foco na marca ao voltar ao topo | must |

## 4. Requisitos não funcionais

| ID | Requisito | Critério |
| --- | --- | --- |
| RNF-01 | Acessibilidade | WCAG 2.2 AA aplicável. Preservar ordem de leitura, texto alternativo, contraste, foco visível, zoom de 200% e reflow a 320 px. O estado visual de entrada mantém a árvore acessível e a interação |
| RNF-02 | Entrega nativa | Nenhuma dependência de animação ou requisição externa nova. Usar transformação e opacidade nas transições comuns, uma máscara editorial e um traço SVG no piloto. Manter a rolagem nativa, sem polling ou cálculos contínuos ligados à rolagem |
| RNF-03 | Carga e fluidez | Comparar candidato e baseline em ambiente equivalente. Usar 2,5 s de LCP e 0,1 de CLS como referências. O Scroll Reveal não introduz deslocamento de layout nem oculta candidatos a LCP. A referência de 200 ms para INP exige dados de campo |
| RNF-04 | Compatibilidade | Preservar semântica, conteúdo estático, rotas, fragmentos, metadados, regras editoriais e ativos existentes nos builds público e de prévia |
| RNF-05 | Manutenção | Centralizar durações, deslocamentos, curva e intervalos. Documentar os atributos, exclusões, comportamento reduzido e como verificar a entrada de um novo componente |

## 5. Contrato declarativo e estados

| Marcação ou estado | Comportamento |
| --- | --- |
| `data-reveal` | Valores usados pelo piloto `fade-up`, `image-mask` e `line`. O efeito da foto usa a variante de opacidade do catálogo abaixo de 1024 px. `line` é decorativo e iniciado separadamente da interseção do conteúdo |
| `data-reveal-group="stagger"` e `data-reveal-item` | Aplicam a sequência aos resumos elegíveis. Limites de 320 ms em desktop e 180 ms em telas menores, definidos em tokens comuns |
| Padrão | Layout e conteúdo na posição final. O controlador permanece ocioso em rotas sem alvos |
| Preparado | Conteúdo elegível baixo na página após inicialização registrada. Foco e fragmento prevalecem desde esse estado |
| Revelado | Entrada disparada uma vez e alvo liberado. O repouso restaura as propriedades visuais originais |
| Estado final imediato | Aplicado sem atraso durante movimento reduzido, falha, indisponibilidade do recurso, foco ou âncora. Se a preferência voltar a permitir movimento, o conteúdo que já foi exibido permanece no estado final |

Usar o `threshold: 0`, com a viewport como raiz, e a curva `cubic-bezier(0.22, 1, 0.36, 1)`. Os botões, links essenciais e seus ancestrais interativos ficam fora das entradas. Grupos do piloto não envolvem o CTA. O único elemento inicialmente animado na primeira dobra é o arco decorativo elegível. [Tokens e ciclo de vida aprovados](DESIGN-041-scroll-reveal.md#2-catálogo-tokens-e-api-declarativa)

## 6. Critérios de aceite do piloto

| ID | Aceite e verificação |
| --- | --- |
| CA-01 | **Conteúdo inicial e sem JavaScript.** Verificar HTTP, `main`, H1 e conteúdo essencial nas oito rotas públicas com o script desligado e smoke do build de prévia. Na Home, atrasar o script principal e confirmar a abertura e os links para Sobre e Matrículas antes de inicializar. Comparar o HTML e os atributos da foto principal, seus candidatos de `srcset`, `sizes`, dimensões, alt e prioridade com o build-base |
| CA-02 | **Hero e efeitos.** Comparar início, progresso e repouso com o estudo G2. Verificar o arco em desktop e sua ausência em movimento nas variantes abaixo de 1024 px. Conferir a foto editorial com máscara em 1024 px ou mais e opacidade abaixo do limiar, além do Fade Up e intervalo dos polos. Asserir por estado observável, estilo computado ou término de transição. Capturar desktop e mobile. Validar área e destino dos CTAs durante a entrada |
| CA-03 | **Observação e histórico.** Instrumentar o controlador ou o observador nativo para verificar uma instância ativa do sistema por raiz, ausência de instância em páginas sem alvos, limpeza na desmontagem e `unobserve` após entrada. Rolar até os alvos, subir, descer e usar o retorno ao topo. Navegar entre páginas, voltar e avançar e verificar a posição restaurada pelo browser, quando preservada, e que um documento recuperado do cache mantém o estado dos alvos concluídos |
| CA-04 | **Teclado, fragmento e preferência.** Testar Tab e foco programático sobre alvo elegível e seus ancestrais em cenário controlado. Conferir âncora na abertura direta, mudança de fragmento e movimento reduzido na carga e ao vivo. Verificar repouso imediato, foco visível e ordem e nomes acessíveis. Registrar verificação manual com leitor de tela |
| CA-05 | **Falhas.** Remover `IntersectionObserver` antes de carregar Home e Matrículas e verificar `main`, ausência de exceções, CTA, endereços e links de rota. Conferir a medição direta do mapa numa viewport com `ResizeObserver` disponível e acesso aos endereços sem ambos os observadores. Simular exceção após o preparo parcial do Scroll Reveal e confirmar restauração do estado final dos alvos e descarte da instância. Reexecutar os fluxos normais de topo e de mapa |
| CA-06 | **Layout e regressão das rotas.** Verificar rolagem horizontal, erros de página e falhas inesperadas de recursos em 320 × 568, 390 × 844, 768 × 1024, 1024 × 768, 1440 × 900 e 1920 × 1080 nas rotas públicas. No piloto, conferir ainda ultrawide, mobile horizontal e zoom de 200%. Reexecutar navegação, notícias, filtros, galeria, lightbox, Formação, Matrículas, Apoiadores e 404 nos cenários existentes e validar o isolamento editorial da prévia |
| CA-07 | **Performance.** Comparar três ou mais navegações por perfil no build-base e no candidato, sob a mesma versão de Chromium, viewport, cache, rede e CPU. Registrar LCP, candidato a LCP, CLS, volume de JS, requisições e tarefas longas. Medir rolagem e observar retenção de memória e número de alvos registrados após navegações sucessivas. Se um aumento se repetir fora da variação observada na base, investigar em nova rodada pareada antes do parecer. Registrar o LCP móvel preexistente de Notícias e separar medições de laboratório de dados de campo ou métricas não medidas |
| CA-08 | **Entrega reproduzível.** Rodar `pnpm lint`, `pnpm format:check`, `pnpm typecheck`, `pnpm audit:design`, `pnpm test`, `pnpm build` e `pnpm build:prototype`. Rodar `pnpm test:e2e` no build público e repetir nos cenários aplicáveis com `ACEFF_PROTOTYPE=1`. Anexar comandos, versões, resultados, capturas, traces ou gravações pertinentes e o guia de uso dos atributos |

## 7. Riscos e dependências

| Item | Tratamento |
| --- | --- |
| Mídia editorial pode entrar na primeira dobra em viewport maior | Verificar posição inicial antes de preparar e manter as primeiras dobras protegidas em todos os tamanhos |
| Máscara e traço podem elevar o custo de pintura | Manter os dois usos pontuais. Inspecionar quadros, long tasks e fluidez antes de usar a técnica em outras seções |
| Histórico e renderização em Strict Mode podem reativar efeitos | Cobrir vida útil de raiz, cache de navegação, remoção de observadores, estados de foco e capacidade reduzida em teste |
| Notícias já teve LCP móvel de 2,548 s na linha de base | Registrar o valor anterior e confirmar a medição com os mesmos perfis. Manter a investigação de desempenho existente separada do recorte visual do piloto |
| O contêiner do baseline histórico não tinha manifesto do artefato registrado | Reconstruir o commit de referência e o candidato no mesmo ambiente para a comparação do CA-07 |
| Aprovações e expansão | G1 e G2 estão registrados. O G3 autoriza abrir a tarefa do piloto. A expansão depende dos resultados e da revisão do piloto e do escopo aplicável |

## 8. Aprovação G3 e rastreabilidade

| Campo | Registro |
| --- | --- |
| Aprovador | Elessandro / EPMDEVTECH |
| Estado | Aprovada em 2026-12-14 |
| Decisão | Aprovados o piloto da Home, a proteção dos observadores existentes e os oito critérios de aceite desta SPEC |
| Discovery e design | [DISC-041](DISC-041-scroll-reveal.md) · [DESIGN-041](DESIGN-041-scroll-reveal.md) |
| Decisões de arquitetura | [ADR-0002](../adr/0002-stack-frontend-ssg.md) · [ADR-0004](../adr/0004-sistema-de-movimento.md) |
| TASK | [TASK-049](../tasks/TASK-049-piloto-scroll-reveal.md) |

## Handoff — 2026-12-14 — SPEC-045

```yaml
task: TASK-049
spec: SPEC-045
from: Especificação
to: Elessandro / EPMDEVTECH
state: concluída
```

- **Feito.** Aceite G3, implementação, evidências G4 e parecer independente favorável após as correções.
- **Aceite.** G5 aprovado por Elessandro / EPMDEVTECH na [REV-046](../reviews/REV-046-piloto-scroll-reveal.md).
- **Decisões.** Controlador nativo compartilhado, alvos só na Home e proteção dos observadores preexistentes. [ADR-0004](../adr/0004-sistema-de-movimento.md)
- **Riscos.** Preservar o primeiro quadro, medir o custo da máscara e validar histórico, foco e recuperação de falhas.
- **Próximo passo.** [TASK-050](../tasks/TASK-050-expansao-scroll-reveal.md), vinculada à SPEC-046.
- **Arquivos.** DISC-041, DESIGN-041, ADR-0004, SPEC-045 e PROJECT.md.
