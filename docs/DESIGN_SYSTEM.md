# Design system da Aceffut

**Estado** · Identidade cromática verificada na SPEC-043 e candidato geométrico da Hero em revisão local. [DESIGN-040](../specs/DESIGN-040-hero-geometria-tatica.md) · [DESIGN-002](../specs/DESIGN-002-refinamento-identidade-aceff.md)

## Referência de marca

O escudo de `icon-acefut.jpg` tem áreas em vinho, vermelho profundo e branco. O site usa a derivada WebP existente e o favicon do projeto. A paleta abaixo é uma interpretação digital para o protótipo comercial e depende de confirmação para uso como referência oficial. Aplicar as cores às superfícies da interface preservando os arquivos de marca e fotografia.

## Cores e tokens

| Token | Valor | Aplicação |
| --- | --- | --- |
| `--brand-primary` | `#700C12` | CTA principal, links e foco em superfície clara |
| `--brand-deep` | `#420609` | Moldura do site e ação pressionada |
| `--brand-accent` | `#981B24` | Ênfase e interação |
| `--brand-dark` | `#210809` | Diálogo da galeria e sobreposição |
| `--brand-white` | `#FFFFFF` | Fundo, cards e texto em superfície escura |
| `--brand-subtle` | `#F3E7E8` | Seleção, realce discreto e hover secundário |
| `--surface` | `#F7F5F5` | Seções alternadas |
| `--foreground` | `#252122` | Texto principal |
| `--muted-foreground` | `#71686A` | Texto secundário e borda de campo |
| `--border` | `#E4DCDD` | Hairlines e contornos que dispensam contraste funcional |
| `--primary-hover` | `#59090E` | CTA principal em hover |

Os papéis semânticos ficam em `src/styles/globals.css`, com aliases Tailwind 4 em `@theme inline`. `--primary` aponta para o bordô, `--primary-active` para o vinho e `--primary-foreground` para o branco. Erro e sucesso usam `--danger`, `--success` e `--success-surface`. O token `--info` fica reservado a mensagens informativas. O tema do documento coincide com o bordô. `pnpm audit:design` e Playwright verificam essa relação.

## Composição de Formação e Hero

Na SPEC-043, Formação tem abertura #790E20, subtítulo #D0AE5F, corpo branco e painel da categoria ativa #420609. O texto editorial #514744 usa `--text-secondary-editorial` em Formação, Sobre, Localização e Equipe. A trilha conserva forma, texto e semântica de seleção.

O CTA contextual do Hero usa #252122 sobre #D0AE5F em repouso (7,51:1), #F2EFEC em hover (13,90:1) e #C6A04A enquanto pressionado (6,46:1). O foco branco tem 3 px com afastamento de 3 px. O redesign mantém esses estados e posiciona o painel antes da foto em telas abaixo de 1024 px. [Design cromático aprovado](../specs/DESIGN-039-evolucao-cromatica-aceffut.md) · [Design geométrico aprovado](../specs/DESIGN-040-hero-geometria-tatica.md)

## Contrastes calculados para as combinações sólidas

| Combinação | Razão | Uso |
| --- | --- | --- |
| Branco e bordô | 12,00:1 | CTA primário |
| Branco e hover `#59090E` | 14,28:1 | CTA em hover |
| Branco e vinho | 16,64:1 | CTA pressionado, navegação e rodapé |
| Texto secundário e superfície | 4,97:1 | Texto normal e borda funcional |
| Vermelho esportivo e branco | 8,34:1 | Interação em fundo claro |
| Bordô e rosa suave | 9,95:1 | Ação secundária em hover |
| Rosa suave e vinho | 13,80:1 | Foco em fundo vinho |
| Divisor e branco | 1,35:1 | Separação ornamental |
| Bordô e vinho | 1,39:1 | O contorno de foco nesse fundo deve usar uma cor clara |

As razões usam a luminância relativa das cores sólidas conforme WCAG. No código, medir os contextos efetivamente renderizados, incluindo foto, transparência e borda adjacente ao controle. [WCAG 2.2](https://www.w3.org/TR/WCAG22/)

## Padrões de uso

- Tipografia de sistema, peso forte no título principal e largura de leitura contida em artigos. Caixa alta concentrada em ações e títulos que pedirem ênfase.
- Ações comerciais com texto, cor, peso e geometria. Ações secundárias em bordô sobre superfície clara ou em branco sobre fundo escuro. Foco visível e áreas de interação compatíveis com teclado e toque.
- Lucide React para ícones funcionais, com `currentColor`, traço consistente e dimensões de 16, 20 ou 24 px. O nome acessível pertence ao controle. [Lucide React](https://lucide.dev/guide/react)
- Agrupamentos abertos para fotografias e notícias. Divisores finos e raios contidos em controles e superfícies funcionais.
- Abertura de menu, diálogo, feedback e navegação preservam as transições úteis e respeitam movimento reduzido.

- Raio de 8 px para painéis de conteúdo e 6 px para controles. As ações primárias e secundárias partilham geometria e estados em `.action-primary` e `.action-secondary`.
- Ações de texto sem SVG, setas ou pseudoelementos decorativos. Abrir rota no mapa e copiar endereço são exceções funcionais marcadas com `data-action-icon`.
- O hero usa a foto de fundo e texto central no desktop. Em telas estreitas, a foto ocupa a largura disponível após as ações, com o grupo e a taça no quadro. O navegador escolhe entre variantes WebP integrais. [DESIGN-007](../specs/DESIGN-007-restauracao-visual-aceff.md)

## Mural de apoiadores

A vitrine usa uma superfície clara contínua. Uma moldura neutra de 1 px encontra o título bordô no topo e o escudo da Aceffut na base. As artes são distribuídas em linhas centralizadas de 2, 3, 4 ou 5 marcas. Cada arte usa proporções próprias, área óptica limitada, `object-fit: contain`, dimensões explícitas e carregamento lazy. Destinos oficiais validados recebem links com foco visível e nome acessível pela marca. [DESIGN-004](../specs/DESIGN-004-vitrine-de-apoiadores.md)

## Galeria editorial

A home apresenta uma fotografia principal e cinco complementares quando o acervo permite. Em telas largas, a principal ocupa as duas primeiras linhas à esquerda. Duas imagens menores e uma horizontal preenchem a direita, com outras duas horizontais na base. As fotos preenchidas usam pontos focais individuais. Filtros e catálogo completo usam as proporções dos arquivos. Categorias usam rótulos tipográficos e uma linha bordô no filtro ativo. O foco aparece no botão da fotografia, e o lightbox mostra o arquivo completo sobre fundo sólido com controles de teclado. [DESIGN-007](../specs/DESIGN-007-restauracao-visual-aceff.md)

## Jornada de formação esportiva

O cabeçalho e o nome da categoria usam serifa local. Três fases e seis controles compartilham uma linha horizontal. O ponto ativo combina anel, tamanho e centro preenchido. A seleção abre um painel em vinho com imagem na primeira região, número contornado e CTA em superfície clara. A foto depende da autorização de uso e usa um ponto focal por etapa. Em telas estreitas, imagem e texto ficam empilhados na mesma composição. [DESIGN-008](../specs/DESIGN-008-jornada-formacao.md)

## Cabeçalho e Hero institucional

O cabeçalho branco mantém a marca oficial, a navegação principal e o CTA Matrículas. Em telas abaixo de 1280 px, os destinos passam ao menu móvel. O Hero usa a fotografia institucional existente, título em Barlow Condensed, painel sólido bordô e faixa off-white com os dois dados confirmados pela Aceffut: faixa etária e quantidade de categorias. A fotografia fica sem filtros e usa enquadramento por breakpoint. A apresentação institucional abaixo da faixa usa fotografia em proporção natural e um link editorial para Sobre. [DESIGN-032](../specs/DESIGN-032-apresentacao-institucional-home.md)

O palco da Home usa `--hero-dark` no fundo, `--hero-wine` na superfície chanfrada do painel e `--hero-gold` no contorno que liga painel e foto. Em desktop, círculo parcial, diagonais e setas tracejadas ficam nas áreas livres. A variante compacta usa molduras simples e mantém o CTA antes da foto. As máscaras agem no fundo do painel e na fotografia. O anel de foco e a seleção de texto ocupam o plano de conteúdo. [DESIGN-040](../specs/DESIGN-040-hero-geometria-tatica.md)

## Scroll Reveal nas rotas da Aceffut

O conteúdo de cada rota usa o mesmo controlador. Os tokens e os estilos dos efeitos ficam em `src/styles/scroll-reveal.css`. [Design do piloto](../specs/DESIGN-041-scroll-reveal.md) · [Mapa por rota](../specs/DESIGN-042-expansao-scroll-reveal.md) · [Controlador](../src/lib/scroll-reveal.ts)

| Marcação | Onde usar |
| --- | --- |
| `data-reveal="fade-up"` | Bloco editorial curto que pode aparecer abaixo da dobra. Separar o texto do contêiner que contém links ou outros controles |
| `data-reveal="fade-in"` | Logotipo, foto editorial secundária, tags de notícia ou divisor decorativo |
| `data-reveal="scale"` | Miniatura secundária dentro do botão de galeria. Usa escala de 0,97 a 1 em desktop e opacidade em telas menores |
| `data-reveal="image-mask"` | Foto editorial secundária, com dimensões reservadas e carregamento existente. Usa máscara a partir de 1024 px e opacidade nas larguras menores |
| `data-reveal="line"` | Arco decorativo da Hero com `pathLength="1"`. Entra apenas na abertura em desktop, com movimento permitido |
| `data-reveal-group="stagger"` e `data-reveal-item` | Grupo curto cujos itens podem entrar juntos. O intervalo acompanha a ordem do DOM e só se aplica aos itens que entram na mesma leitura do observador |
| `data-reveal-group="gallery"` | Coleção com até quatro miniaturas em movimento ao mesmo tempo. As demais ficam imediatamente no estado final |

O controlador escreve e remove `data-reveal-state`. Mantenha CTAs, candidatos a LCP e controles fora dos alvos. Ao substituir uma coleção por filtro, chame `settleScrollReveal` com seu contêiner antes da atualização. Isso conclui os alvos e libera a inscrição dos itens. Confira a primeira dobra, o foco e a âncora, o estado com movimento reduzido, a ausência de JavaScript e o repouso após rolar de volta.

Rótulos de regiões com `aria-labelledby` ficam em repouso no evento de foco. Alvos que passam para a área visível enquanto a página permanece na posição inicial de rolagem também ficam imediatamente em repouso. [Retestes da REV-047](../reviews/REV-047-expansao-scroll-reveal.md#achados-e-correções)
