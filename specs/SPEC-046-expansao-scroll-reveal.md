# SPEC-046 — Expansão do Scroll Reveal na Aceffut

```yaml
id: SPEC-046
title: Expansão do Scroll Reveal na Aceffut
status: verified
owner: EPMDEVTECH
approvers: [Elessandro / EPMDEVTECH]
approved_at: 2026-12-14
created: 2026-12-14
updated: 2026-12-14
discovery: DISC-041
design: DESIGN-042
adrs: [ADR-0002, ADR-0004]
supersedes: null
tasks: [TASK-050]
```

## 1. Contexto e objetivo

O piloto da SPEC-045 está disponível na prévia da Home. A expansão aplica o movimento às demais seções da Home e às páginas do catálogo, mantendo o controlador compartilhado da ADR-0004. O resultado esperado é pelo menos uma entrada percebida ao percorrer cada rota pública nos dois tamanhos de referência e nas páginas do catálogo da prévia, conforme os alvos de cada página. [Design da expansão](DESIGN-042-expansao-scroll-reveal.md) · [Revisão do piloto](../reviews/REV-046-piloto-scroll-reveal.md)

## 2. Escopo e não-objetivos

| Dentro da entrega | Fora da entrega |
| --- | --- |
| Marcações em componentes compartilhados, nos trechos elegíveis das páginas públicas e de prévia | Novas rotas, reordenação de seções, novos textos ou novos arquivos de mídia |
| Opacidade e escala discreta, sobre a base de estilos e o controlador do piloto | Dependências externas, mudança de framework, sistema paralelo de animações ou mudanças nos controles |
| Paridade dos alvos entre React e HTML estático, incluindo as tags existentes no artigo | Alterações de metadados, de catálogo, de regras de publicação ou nos destinos dos CTAs |
| Regressão, evidências por rota e atualização do container de revisão em `localhost:5219` | Publicação em produção, merge e push |

## 3. Requisitos funcionais

| ID | Requisito | Prioridade |
| --- | --- | --- |
| RF-01 | Na Home, manter os alvos do piloto e aplicar entrada ao texto editorial de Notícias, ao título e às fotos secundárias da galeria e às marcas elegíveis. Incluir os resumos de Conquistas e Projetos sociais quando habilitados pelo catálogo | must |
| RF-02 | Em Sobre, aplicar entradas aos marcos, pilares, fotografias editoriais finais e indicadores elegíveis. Em Formação, aplicar a sequência a fundamentos e benefícios abaixo da primeira dobra e Fade Up à apresentação de Etapas da Formação Esportiva. Preservar a introdução visível, as ações e a interação de categorias | must |
| RF-03 | Em Galeria, usar opacidade e escala de entrada discreta em miniaturas secundárias elegíveis no desktop, com opacidade nas telas menores. Limitar a quatro fotos em animação simultânea na coleção. Mostrar as demais imediatamente. Foco no botão da foto conclui a entrada da imagem no mesmo evento e o lightbox preserva sua interação | must |
| RF-04 | Em Notícias, animar o título e os dados complementares de Aceffut na mídia e aplicar sequência a resumos secundários elegíveis quando houver listagem adicional. Em cada artigo existente, reutilizar as tags do React no HTML estático e fazê-las entrar por opacidade após o artigo. O título de Notícias Relacionadas pode entrar quando a lista existir. Capas, parágrafos, resultados de busca, controles e links ficam imediatos | must |
| RF-05 | Em Apoiadores, aplicar opacidade às marcas secundárias e Fade Up aos resumos de Atuação esportiva e social elegíveis. O traço decorativo do quadro de patrocínio garante um alvo mais abaixo nos tamanhos onde o conteúdo de impacto já estiver na primeira dobra. Em Matrículas, animar os textos complementares dos polos e o título do FAQ. Mensagens, instruções essenciais, formulários, cópia, contatos e controles permanecem operáveis | must |
| RF-06 | Em Equipe na prévia, as informações elegíveis fora do carrossel e um divisor decorativo no fechamento da seção permitem a entrada sem animar os perfis ou seus controles. Em Conquistas, Projetos sociais, Trajetórias e Transparência, usar títulos e resumos secundários existentes. As matérias de prévia reutilizam o comportamento dos artigos públicos | must |
| RF-07 | Ao filtrar Galeria ou Notícias, concluir e desregistrar os alvos da coleção anterior. Mostrar os resultados, inclusive itens que retornarem após limpar filtros, no estado final. Troca de categorias, abertura e fechamento do lightbox e interação com perguntas do FAQ conservam o estado da rota e a prioridade dos controles | must |
| RF-08 | Preparar apenas alvos fora da primeira dobra e após registro bem-sucedido no controlador. Manter o estado final durante foco, âncora, movimento reduzido, falha e indisponibilidade da API. O estado concluído persiste dentro do documento e quando o navegador o restaura do cache de histórico. Cabeçalho, rodapé e 404 ficam imediatos | must |

Os dois traços decorativos previstos em RF-05 e RF-06 foram aprovados junto desta SPEC. O [adendo do DESIGN-042](DESIGN-042-expansao-scroll-reveal.md#ajuste-de-alvos-para-g2) detalha a aplicação nos tamanhos de referência.

## 4. Requisitos não funcionais

| ID | Requisito | Critério |
| --- | --- | --- |
| RNF-01 | Acessibilidade | WCAG 2.2 AA aplicável. Preservar a ordem semântica, a árvore acessível, os nomes e o contraste. Alvos de foco ou fragmento e seus blocos associados devem estar no estado final quando o navegador os alcançar. Verificar movimento reduzido, reflow em 320 px e zoom de 200% |
| RNF-02 | Desempenho e suavidade | Manter candidatos a LCP imediatamente visíveis e preservar suas dimensões e prioridades. Comparar o piloto e o candidato com perfis equivalentes. Usar como referências LCP até 2,5 s e CLS até 0,1. Se uma diferença se repetir fora da variação da base, investigar em nova rodada pareada antes do parecer |
| RNF-03 | Custo de entrega | Reutilizar o observador e os tokens do piloto. Animar principalmente opacidade e transformações. Manter uma instância de revelação por raiz ativa e desregistrar alvos que saíram da coleção, foram concluídos ou mudaram de rota. Preservar a quantidade de requisições e as origens existentes |
| RNF-04 | Compatibilidade editorial | A mesma marcação declarativa deve constar em blocos equivalentes no HTML estático e no React. O catálogo público e os modos de prévia conservam suas regras de indexação, elegibilidade e metadados |

## 5. Contrato e estados

- `data-reveal` continua declarando o efeito. A expansão usa `fade-up`, `fade-in` e `scale`. `image-mask` e `line` seguem nos alvos existentes do piloto. Escala de 0,97 a 1 só em mídia secundária da galeria a partir de 1024 px. Abaixo desse limite, usar Fade In. As durações, a curva e o intervalo de Stagger seguem o [DESIGN-041](DESIGN-041-scroll-reveal.md#2-catálogo-tokens-e-api-declarativa).
- `data-reveal-group="stagger"` e `data-reveal-item` mantêm a ordem do DOM. A coleção da galeria usa o limite de quatro sem colocar outros itens em espera. Os contêineres interativos informam a substituição de sua coleção ao mesmo controlador.
- O HTML inicial e o estado final mantêm dimensões, layout e conteúdo. Alvos inscritos podem ficar preparados abaixo da dobra, entrar uma vez e retornar ao repouso. Falha, foco, âncora e movimento reduzido finalizam o alvo e liberam o registro. A renderização sem JavaScript continua usando o estado final.

## 6. Critérios de aceite

| ID | Aceite | Verificação |
| --- | --- | --- |
| CA-01 | Cada uma das oito rotas públicas registra pelo menos uma entrada editorial real durante a rolagem desde o topo em 390 × 844 e 1440 × 900, com movimento permitido. A Home registra pelo menos uma entrada nova além do piloto | Playwright espera por mudança de estado ou evento de animação nos alvos do DESIGN-042. Capturar o início e o repouso de cada rota, e registrar os efeitos efetivamente disparados |
| CA-02 | A prévia cobre Equipe, Conquistas, Projetos sociais, Trajetórias, Transparência e matérias condicionais, quando presentes. Equipe exibe o divisor de encerramento sem alterar o comportamento do carrossel. Nenhum conteúdo condicional aparece indevidamente no público | Testar as rotas dos dois builds, os links condicionais, os status HTTP, as diretivas de indexação e o estado inicial dos controles. Assegurar que o 404 continua imediato |
| CA-03 | Primeira dobra, candidatos a LCP, links, CTAs e controles aparecem desde a carga. Carregamento lento ou indisponibilidade de JavaScript mantém o conteúdo legível. O artigo traz as mesmas tags e marcações no HTML inicial e no React | Comparar o piloto com o candidato em seis viewports, incluindo 320 × 568 e 1920 × 1080. Fazer análise sem JavaScript, com script atrasado, em zoom de 200% e com viewport sem espaço para rolagem |
| CA-04 | Aplicar limite às miniaturas, preservar foco e limpar a coleção ao trocar filtros. Abrir e fechar a foto ou mudar categorias de Formação conserva o estado anterior. O FAQ e os controles de Matrículas permanecem operáveis | Testar grupos concorrentes, foco em miniatura, filtro e restauração do catálogo, teclado do lightbox, categorias e FAQ. Verificar que alvos removidos deixam de ser observados e que os resultados de uma interação entram em estado final |
| CA-05 | Foco e fragmento revelam imediatamente o conteúdo associado. Movimento reduzido vale desde a carga e quando ativado durante uma entrada. Navegar, voltar, avançar, voltar ao topo e simular falha do observador não provoca sumiço de conteúdo ou observadores acumulados | Exercitar Tab e foco programático, `#historia`, `#pilares`, `#aceffut-na-midia` e `#faq`, incluindo links diretos. Registrar leitor de tela, recuperação em falha e desmontagem da raiz |
| CA-06 | Sem overflow horizontal, deslocamento introduzido pelos efeitos, erros de página ou falhas novas de recursos. O candidato mantém o peso e o custo de pintura compatíveis com o piloto | Medir LCP, CLS, bytes, requisições e tarefas longas com registros por rota e perfil. Em Notícias, usar a janela estendida e informar o último candidato de LCP. Registrar fluidez na rolagem, alvos ativos e memória após navegação sucessiva. Identificar métricas de campo sem amostra |
| CA-07 | A regressão passa nos builds público e `prototype`, e a prévia local serve exatamente o build validado | Executar `pnpm lint`, `pnpm format:check`, `pnpm typecheck`, `pnpm audit:design`, `pnpm test`, `pnpm build`, `pnpm build:prototype` e `pnpm test:e2e` nos modos aplicáveis. Atualizar a prévia na porta estrita 5219 e repetir em navegador os cenários de movimento por rota |

## 7. Riscos e dependências

| Item | Tratamento |
| --- | --- |
| Catálogo com pouco conteúdo na parte alta de uma rota | Usar alvos comprovadamente abaixo da primeira dobra nos tamanhos de referência. Nos tamanhos em que todo o conteúdo já cabe na dobra, deixar a página imediata |
| Equipe e contato de patrocínio | O levantamento local encontrou a introdução de Equipe acima da dobra e o quadro de patrocínio abaixo dela em 1440 × 900. Os dois alvos decorativos propostos atendem a diferença sem animar o carrossel, os textos ou os controles |
| Filtros substituem itens com chaves e ordem diferentes | Encerrar a entrada dos elementos anteriores antes de exibir a coleção nova. Testar limpar, refiltrar e navegar novamente |
| Capa de Notícias aparece como LCP tardio | Usar o piloto como base e estender a observação, como na TASK-049. Registrar separadamente variação de ambiente e diferença comprovada da expansão |
| Gates de entrada | O design, o ajuste de alvos, o G3 da expansão e o G5 do piloto na REV-046 estão aprovados |

## 8. Aprovação G3

| Campo | Registro |
| --- | --- |
| Aprovador | Elessandro / EPMDEVTECH |
| Estado | Aprovada em 2026-12-14 |
| Decisão | Aprovados a expansão, os sete critérios de aceite e o adendo visual de Apoiadores e Equipe |
| Rastreabilidade | [DISC-041](DISC-041-scroll-reveal.md) · [DESIGN-042](DESIGN-042-expansao-scroll-reveal.md) · [ADR-0004](../adr/0004-sistema-de-movimento.md) · [REV-046](../reviews/REV-046-piloto-scroll-reveal.md) |
| Tarefa | [TASK-050](../tasks/TASK-050-expansao-scroll-reveal.md) |

## Handoff — 2026-12-14 — SPEC-046

```yaml
task: TASK-050
spec: SPEC-046
from: Implementação e QA
to: Elessandro / EPMDEVTECH
state: concluída
```

- **Feito.** Entradas do mapa implementadas, marcação de tags compartilhada entre HTML estático e React e verificação final concluída. Elessandro / EPMDEVTECH aprovou o G5 do build corrigido em 2026-12-14 após parecer técnico independente favorável. [REV-047](../reviews/REV-047-expansao-scroll-reveal.md)
- **Decisões.** Concluir os alvos das coleções durante a troca de filtros e reservar o tamanho conhecido da capa de Notícias para medir corretamente a posição de Imprensa.
- **Riscos.** Nas rotas curtas, os alvos que cabem na primeira dobra ficam imediatos. A posição é conferida no catálogo servido. [Evidências](../docs/audits/scroll-reveal/expansion-review/README.md)
- **Arquivos.** DESIGN-042, SPEC-046, TASK-050, REV-047 e PROJECT.md.
