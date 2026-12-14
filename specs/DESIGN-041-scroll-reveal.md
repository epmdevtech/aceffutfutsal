# DESIGN-041 — Movimento de entrada na Aceffut

```yaml
id: DESIGN-041
title: Movimento de entrada na Aceffut
status: approved
owner: EPMDEVTECH
approvers: [Elessandro / EPMDEVTECH]
approved_at: 2026-12-14
discovery: DISC-041
related: [ADR-0002, ADR-0004, DESIGN-040, SPEC-045]
created: 2026-12-14
updated: 2026-12-14
level: AA
```

A leitura começa com o conteúdo em repouso na primeira dobra. Durante a rolagem, movimento curto dá continuidade à passagem entre texto, foto e informações dos polos. A geometria final, a fotografia e o CTA da Hero seguem o DESIGN-040. O pedido de implantação global começa por quatro efeitos no piloto da Home. [Discovery aprovado](DISC-041-scroll-reveal.md) · [Estudo visual](../docs/audits/scroll-reveal/design-review/README.md)

## 1. Fluxo e aplicações do piloto

| Local | Alvo | Desktop | Mobile e tablet | Acesso imediato |
| --- | --- | --- | --- | --- |
| Abertura | Um arco dourado curto nas marcações de quadra do `HeroSection` | Line Reveal em 420 ms a partir da abertura, uma vez | Abaixo de 1024 px, usar a geometria compacta em repouso | H1, descrição, foto, indicador, contornos do palco, links e foco |
| Apresentação institucional | H2 e dois parágrafos em `HomePage` | Fade Up sincronizado, com 20 px e 520 ms quando o texto começar abaixo da dobra | 10 px e 400 ms | Link para Sobre e conteúdo que já estiver na dobra |
| Apresentação institucional | Foto da comunidade em `HomePage` | Image Mask com borda angular que abre da esquerda para a direita, em 600 ms, a partir de 1024 px e somente abaixo da dobra | Fade In em 350 ms | Dimensões, carregamento, recorte final e mídia candidata a LCP |
| Polos de treino | Dois resumos de `HomeLocations` | Stagger na ordem do DOM, com 80 ms entre itens. O atraso só se aplica aos itens que começam a entrar juntos | 60 ms entre itens e movimento vertical curto | Título da seção e link para Matrículas |

Ao rolar, os alvos abaixo da dobra revelam à medida que entram na viewport. O visitante pode continuar a rolar, voltar ao topo ou seguir um link em qualquer estado. Se um item já atravessou sua entrada, a revelação permanece concluída ao voltar. Em viewport estreita, os polos empilhados respondem cada um à sua própria entrada, sem atraso adicional pela ordem de um item fora da tela.

No piloto, a camada do mapa em Matrículas e o botão de voltar ao topo recebem apenas proteção contra indisponibilidade da API de interseção. O retorno flutuante pode ficar recolhido nessa condição. O mapa usa medição direta se `ResizeObserver` estiver disponível e segue o fluxo existente quando compatível. Se a medição também estiver indisponível, os endereços e os links de rota atendem à consulta. Com a API presente, a ativação tardia do mapa e o comportamento do botão seguem a implementação atual.

## 2. Catálogo, tokens e API declarativa

| Token de movimento | Desktop | Mobile e tablet |
| --- | --- | --- |
| Duração de Fade Up e lateral | 520 ms | 400 ms |
| Duração de Fade In e Scale | 420 ms | 350 ms |
| Duração de máscara da foto | 600 ms | Substituída por Fade In abaixo de 1024 px |
| Duração de geometria decorativa | 520 ms | Geometria em repouso abaixo de 1024 px |
| Duração de linha na Hero | 420 ms | Traçado em repouso abaixo de 1024 px |
| Distância de entrada | 20 px na vertical, 24 px na horizontal | 10 px na vertical. Fade lateral usa a mesma entrada vertical |
| Intervalo e teto de Stagger | 80 ms, até 320 ms | 60 ms, até 180 ms |
| Opacidade inicial e escala inicial | 0 na entrada breve de componentes elegíveis, escala 0,97 para mídia marcada | Escala substituída por opacidade em fotos secundárias |
| Curva editorial | `cubic-bezier(0.22, 1, 0.36, 1)` | Mesma curva |

O catálogo usa `data-reveal` com os valores `fade-up`, `fade-in`, `fade-left`, `fade-right`, `scale`, `image-mask`, `line` e `geometric`. Sequências curtas usam `data-reveal-group="stagger"` e `data-reveal-item`. O atraso vem do grupo e dos tokens. Em um grupo com mais itens do que o teto permite, todo atraso adicional fica limitado ao teto. A escolha do alvo determina o efeito. Atributos extras de configuração entram apenas com necessidade verificada.

Fade Up é o padrão editorial. Fade lateral deve ficar dentro da caixa de uma composição com espaço seguro. Scale só serve a mídia secundária. Image Mask recorta a foto por um único intervalo. Geometric revela uma superfície decorativa angular em uma composição futura que justifique o efeito. Ele permanece reservado até a revisão do rollout. As caixas, as imagens, a paleta `--hero-gold` e a tipografia Barlow Condensed seguem os tokens e as dimensões existentes.

## 3. Estados e ciclo de vida

| Estado ou cenário | Comportamento |
| --- | --- |
| Padrão, incluindo HTML estático e carregamento lento do script | Conteúdo e decoração no estado final. Nenhum atributo declarativo torna um alvo invisível por si só |
| Preparado | Só após a criação e o registro bem-sucedidos do observador. O alvo é elegível e fica completamente abaixo da viewport inicial. A checagem inicial observa também foco, fragmento e itens já alcançados |
| Revelado | A primeira interseção inicia a transição. O alvo sai da lista observada. Ao terminar, retirar as propriedades temporárias de transformação, máscara ou traçado para voltar ao estilo de repouso. Ao voltar ou fechar um componente interativo, o alvo conserva esse estado final |
| Focado, destino de fragmento ou preferência reduzida | Concluir de imediato o alvo e seus ancestrais preparados. CSS de preferência reduzida garante o repouso visual. O controlador também desarma as entradas afetadas, inclusive quando a preferência mudar durante a sessão |
| Falha parcial, erro de configuração ou navegador incompatível | Restaurar imediatamente os alvos afetados ao estado final e liberar os registros. O processo é silencioso para a interface. Controles com necessidades próprias mantêm suas alternativas de operação |
| Catálogo vazio ou lançamento condicional | Sem alvos, o controlador permanece ocioso. Vazio, aviso editorial e permissão da página seguem o catálogo e as regras de publicação existentes |
| Rota nova ou volta pelo histórico | Limpar listeners e observador quando a raiz de rota for desmontada. Na restauração de documento em cache pelo navegador, conservar alvos concluídos e checar o foco e o ponto de leitura. Tratar mudança de fragmento sem reiniciar a página |

O layout React integra o controlador à raiz do conteúdo de rota, conforme a ADR-0004. Usar `threshold: 0` com a viewport como raiz, reagindo à primeira interseção. Isso aciona a entrada na borda e permite observar blocos mais altos que a viewport. A prerenderização grava apenas marcações declarativas. O controlador verifica a geometria no início, agrupa leituras antes de escrever o estado, marca os alvos já alcançados como concluídos e só prepara o que ficou abaixo da dobra. Reentradas do ciclo React e a sequência de desmontagem precisam ser idempotentes. Em filtros, abas e lightboxes, usar alvos estáveis fora da região substituída pelos controles.

A implementação usa propriedades de transformação e opacidade como regra. A máscara da foto e o traço SVG têm um alvo cada no piloto. O arco usa o próprio ativo vetorial e o traçado progressivo com distância normalizada. A expansão depende da medição de pintura no dispositivo móvel e de custo total aceitável no piloto. [Decisão de arquitetura](../adr/0004-sistema-de-movimento.md)

## 4. Conteúdo, acessibilidade e responsividade

- Os efeitos são visuais. O conteúdo preserva sua estrutura de títulos, alt, ordem de leitura, contraste, indicadores de foco e árvore de acessibilidade. Somente o detalhe SVG decorativo usa a semântica de decoração já adotada na Hero.
- A página deve manter leitura e ações estáticas sem JavaScript. Com JavaScript, os controles existentes continuam operáveis por teclado, toque e leitor de tela. Ao pressionar Tab ou seguir uma âncora, o conteúdo focado precisa aparecer no mesmo movimento de foco ou navegação. Usar resposta visual imediata sem depender do tempo de transição.
- Preferência de movimento reduzido ativa produz o estado final da composição, inclusive após mudança ao vivo. Em orientação horizontal e zoom de 200%, recalcular elegibilidade pela viewport real. A refluência em 320 px mantém texto, foco e CTA dentro da largura disponível.
- A revisão G4 inclui inspeção por teclado, foco e âncoras, anúncio em leitor de tela, zoom de 200% e movimento reduzido. As mesmas restrições protegem cabeçalho, rodapé, notícias, marcas, formulário, mapa, lightbox, filtros e CTA no rollout. A [matriz por rota](../docs/audits/scroll-reveal/README.md#inventário-e-matriz-preliminar-de-aplicação) segue como referência para o recorte de expansão, sujeito à validação do piloto.

## 5. Aceite visual e técnico proposto

1. A abertura exibe texto, foto e CTA no primeiro quadro. O traço secundário termina no desenho da Hero existente. Em repouso, o estudo e o quadro de referência coincidem.
2. A apresentação usa a foto original. O recorte angular termina em quadro inteiro, sem mudar `sizes`, proporção reservada ou seleção de mídia. A versão sem máscara preserva a leitura e a disponibilidade das ações na largura estreita.
3. Os dois polos entram na ordem do DOM e mantêm o CTA ativo do começo ao fim. O intervalo não deve ser perceptível como espera quando a lista entra empilhada.
4. Playwright verifica uma entrada por alvo, inicialização sem duplicatas, desmontagem, foco, âncoras, histórico, no-JS, falha durante preparo, preferência reduzida e overflow. Os controles de Home e Matrículas continuam íntegros quando falta `IntersectionObserver`.
5. Comparar em G4 a carga e a rolagem do piloto com o build-base usando os mesmos perfis. Medir LCP e CLS, bytes e requisições, tarefas longas e descarte dos observadores após navegação. Usar a referência de 2,5 s e 0,1 e registrar a condição anterior de Notícias. A meta de INP de 200 ms depende de dados de campo. Avaliar interações de laboratório em separado.

## 6. Aprovação G2

| Campo | Registro |
| --- | --- |
| Aprovador | Elessandro / EPMDEVTECH |
| Estado | Aprovado em 2026-12-14 |
| Decisão | Aprovadas a sequência, os estados, as simplificações responsivas e a integração nativa descrita na ADR-0004 para a especificação do piloto |
| Etapa seguinte | [SPEC-045](SPEC-045-piloto-scroll-reveal.md) aprovada e piloto validado para revisão G5. [REV-046](../reviews/REV-046-piloto-scroll-reveal.md) |

## Handoff — 2026-12-14 — DESIGN-041

```yaml
task: null
spec: SPEC-045
from: Design
to: Elessandro / EPMDEVTECH
state: parcial
```

- **Feito.** Aceites G1 e G2 registrados; fluxo, catálogo, tokens, estados, critérios de acessibilidade e estudo visual apresentados ao aprovador.
- **Pendente.** Revisão de design e código do piloto entregue na [TASK-049](../tasks/TASK-049-piloto-scroll-reveal.md).
- **Decisões.** Controlador compartilhado por raiz de rota, conteúdo visível por padrão e traço da Hero somente a partir de 1024 px. [ADR-0004](../adr/0004-sistema-de-movimento.md)
- **Riscos.** Breve ausência visual abaixo da dobra em movimento rápido, pintura da máscara angular, restauração do histórico e degradação dos observadores existentes. Evidências do controlador, de performance, de foco e de leitores de tela pertencem ao G4.
- **Próximo passo.** Conferir as capturas do piloto contra este design e registrar o parecer G5.
- **Arquivos.** DISC-041, DESIGN-041, ADR-0004, PROJECT.md e [evidências de design](../docs/audits/scroll-reveal/design-review/README.md).
