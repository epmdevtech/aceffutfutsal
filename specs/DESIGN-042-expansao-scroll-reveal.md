# DESIGN-042 — Scroll Reveal nas páginas da Aceffut

```yaml
id: DESIGN-042
title: Scroll Reveal nas páginas da Aceffut
status: approved
owner: EPMDEVTECH
approvers: [Elessandro / EPMDEVTECH]
approved_at: 2026-12-14
discovery: DISC-041
related: [DESIGN-041, SPEC-045, SPEC-046, ADR-0004]
created: 2026-12-14
updated: 2026-12-14
level: AA
```

A prévia local entrega cinco alvos de revelação na Home, distribuídos entre a Hero, a apresentação e os polos. A conferência HTTP encontrou zero alvos nas sete rotas internas do catálogo público e em Equipe. Esta etapa aplica o controlador existente às demais seções da Home e ao conteúdo editorial de cada rota. [Discovery](DISC-041-scroll-reveal.md#6-escopo-inicial) · [Evidência do piloto](../reviews/REV-046-piloto-scroll-reveal.md)

## Onde o movimento aparece

| Página | O que aparece durante a rolagem | Elementos de acesso imediato |
| --- | --- | --- |
| Home | Além do piloto, entram os resumos de Notícias, o título da galeria e fotos secundárias, e os grupos de marcas apoiadoras. Resumos de Conquistas e Projetos sociais entram quando estiverem presentes | Hero, capa prioritária, links e CTAs |
| Sobre | Marcos da Aceffut e pilares entram em sequência curta. As fotografias editoriais finais ganham entrada suave. Indicadores seguem a mesma linguagem quando estiverem presentes | Abertura, retrato dos idealizadores e destinos de âncora |
| Formação | Fundamentos e benefícios entram em sequência conforme surgem abaixo da primeira dobra. A introdução de Etapas da Formação Esportiva sobe com opacidade | Seletor, foto principal, painel trocado por categoria e ações de matrícula |
| Galeria | Miniaturas secundárias ganham opacidade e escala suave no desktop. No celular, usam apenas opacidade | Primeiras fotos que já estiverem visíveis, botões das fotos, filtros e lightbox |
| Notícias | O título e os dados editoriais de **Aceffut na mídia** entram ao chegar à seção. Resumos secundários podem entrar em sequência quando a listagem tiver mais itens | Capa principal, busca, filtros, contador e links |
| Artigos | As tags existentes entram no fim do texto. O título de Notícias Relacionadas recebe a mesma entrada editorial quando houver matérias relacionadas | H1, capa, texto integral, compartilhar e links relacionados |
| Apoiadores | Marcas secundárias entram por opacidade. Os textos de Atuação esportiva e social entram na chegada à seção | Marcas visíveis na abertura, links das marcas e contato de patrocínio |
| Matrículas | Os textos complementares de localização e o título de Perguntas Frequentes entram conforme aparecem | Formulário, mensagem de matrícula, links de rota, controle do mapa e perguntas acionáveis |
| Rotas do catálogo de prévia | Em Equipe, entram informações abaixo da primeira dobra, fora do carrossel. Em Conquistas, Projetos sociais, Trajetórias e Transparência, entram títulos ou resumos secundários das seções existentes | Controles, links, avisos editoriais e conteúdo já visível. As regras de publicação continuam valendo |

O rodapé, o cabeçalho e a página 404 conservam a apresentação imediata. A comparação final deve mostrar pelo menos uma entrada perceptível em cada página do catálogo atual, em desktop e celular, ao percorrer a partir do topo com movimento habilitado. Uma viewport que já exiba o conteúdo completo preserva a apresentação imediata.

## Comportamento compartilhado

- Usar a arquitetura e os tokens do piloto. Aplicar Fade Up a títulos e resumos e Fade In a logotipos e fotografias secundárias. Usar sequência curta nos grupos. Reservar escala discreta à galeria em desktop e a máscara angular à foto editorial já aprovada na Home.
- A coleção responde por pequenos grupos de imagens que chegam à borda da tela. Se várias fotos entrarem juntas, limitar o grupo animado a quatro e exibir as demais imediatamente. O botão mantém foco, nome, área de toque e dimensões. Ao focar a miniatura, sua imagem termina a entrada imediatamente.
- Ao filtrar Galeria ou Notícias, finalizar as entradas da coleção anterior e mostrar os resultados imediatamente. Os itens que reaparecem mantêm o estado final. Trocar categoria de Formação, abrir ou fechar o lightbox e acionar perguntas do FAQ preserva a interação existente.
- Preservar a mesma marcação quando o bloco estiver presente no HTML estático e no React. No artigo, reutilizar as tags existentes nos dois renderizadores para que a entrada também tenha um alvo no catálogo público de uma única matéria.
- Garantir que âncoras abertas diretamente, Tab, foco programático, histórico, volta ao topo, indisponibilidade do observador e preferência de movimento reduzido entreguem o conteúdo imediatamente. Preservar contraste, semântica e ordem. Aplicar a mesma regra à mudança da preferência durante a sessão.

## Verificação

1. Gravar a jornada de rolagem da Home e de cada rota pública atual com movimento habilitado em 390 × 844 e 1440 × 900. Repetir a navegação inicial com movimento reduzido e verificar estado final, sem máscaras de entrada, deslocamentos ou atrasos.
2. Em seis viewports, confirmar que nenhuma primeira dobra ou candidata a LCP fica invisível e que a página conserva largura, alturas reservadas e acesso aos CTAs. Conferir também o fragmento de Imprensa, os marcos históricos e o FAQ.
3. Rodar as regressões de rota, foco, filtros, menu, topo, galeria, formulário, mapa e artigos em público e `prototype`. A prévia deve continuar com `noindex` e o público deve conservar as condições editoriais.
4. Comparar peso, requisições, LCP, CLS e fluidez com o piloto no mesmo ambiente. Repetir a janela de LCP estendida em Notícias para observar a capa. Levar o build validado para revisão na porta local registrada.

## Aprovação G2

| Campo | Registro |
| --- | --- |
| Estado | Mapa aprovado em 2026-12-14 |
| Aprovador | Elessandro / EPMDEVTECH |
| Decisão | Aprovadas as seções e os alvos do mapa para a especificação da expansão |
| Validação da implementação | [SPEC-046](SPEC-046-expansao-scroll-reveal.md) verificada e G5 aprovado na [REV-047](../reviews/REV-047-expansao-scroll-reveal.md) |

## Ajuste de alvos para G2

O aumento de cobertura revelou dois casos em que os tamanhos de referência deixam os alvos do mapa inicial na primeira dobra. Elessandro / EPMDEVTECH aprovou os dois ajustes em 2026-12-14, junto com a SPEC-046. Os traços usam a entrada por opacidade, mantêm o fluxo da página e ficam fora da árvore acessível.

| Página | Achado na primeira dobra | Ajuste proposto |
| --- | --- | --- |
| Apoiadores | Em 1440 × 900, os parágrafos de impacto começam perto de 700 px, enquanto o quadro de patrocínio começa depois da dobra, perto de 940 px | Revelar o traço decorativo existente do quadro de patrocínio. Manter texto, mensagem, cópia e link acessíveis durante toda a entrada |
| Equipe | Em 390 × 844 e 1440 × 900, a introdução e os controles aparecem na primeira dobra. O conteúdo seguinte é o carrossel | Usar um divisor discreto no fechamento da seção, fora do carrossel e com a cor de divisor existente. Manter perfis, retratos, aviso e controles disponíveis |

## Handoff — 2026-12-14 — DESIGN-042

```yaml
task: TASK-050
spec: SPEC-046
from: Design
to: Elessandro / EPMDEVTECH
state: concluída
```

- **Feito.** Conferido o container local e registrado o aceite do mapa, do ajuste de alvos e do build corrigido da [SPEC-046](SPEC-046-expansao-scroll-reveal.md). [REV-047](../reviews/REV-047-expansao-scroll-reveal.md)
- **Decisão.** Exibir movimento abaixo da dobra em cada rota com conteúdo elegível e preservar controles, fotos prioritárias e regras de publicação.
- **Riscos.** Miniaturas montadas por filtro podem perder estado. Artigos precisam compartilhar a marcação das tags entre HTML estático e React.
- **Arquivos.** Este documento e o registro da etapa em `PROJECT.md`.
