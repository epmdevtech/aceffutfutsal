# DESIGN-009 — Hero e navegação institucional

```yaml
id: DESIGN-009
status: approved
owner: EPMDEVTECH
discovery: DISC-009
created: 2026-11-24
level: AA
```

A referência de 1440 × 860 px define a geometria. Cabeçalho branco com 88 px de altura, escudo oficial sem máscara, nome ACEFF FUTSAL condensado e assinatura “TOLEDO · PARANÁ”. A navegação horizontal contém Início, A ACEFF, Formação, Categorias, Competições, Notícias, Galeria e Mais. Os links usam caixa mista, e o sublinhado aparece no hover e no foco. “Mais” abre um menu com Apoiadores, Localização, Contato e Perguntas frequentes. O CTA “Matrículas” tem superfície bordô. Abaixo de 1280 px a navegação passa para o painel móvel e conserva o acesso a matrículas.

O Hero ocupa 640 px em desktop. O painel sólido `#790e20` começa a 94 px do topo do Hero, a 100 px da borda esquerda, mede 620 px e encosta na base. A fotografia cobre a metade direita do Hero e usa ponto de corte que preserva o grupo. O painel traz a identificação institucional em dourado, o título condensado branco em três linhas (`DO PRIMEIRO` / `DRIBLE À ALTA` / `COMPETIÇÃO.`), o texto de apoio e os dois CTAs da referência. A faixa off-white logo abaixo tem 132 px, três colunas com divisores finos e valores condensados bordô. O conteúdo corresponde ao briefing, com as descrições “5–17 anos de idade atendidos”, “06 etapas de formação, do SUB-07 ao SUB-17” e “PR Toledo, Jardim Panorama”. A ACEFF deve confirmar faixa etária e número de categorias antes de publicação definitiva.

A tipografia de exibição é **Barlow Condensed** 600/700, auto-hospedada em `public/fonts` com licença OFL; o texto corrido permanece na sans funcional do sistema. Cores localizadas no Hero: bordô `#790e20`, fundo profundo `#2a1114`, dourado `#d0ae5f`, off-white `#f2efec`, branco `#ffffff`. O dourado foi clareado para assegurar contraste de texto AA sobre o bordô.

Responsivo: até 1279 px a fotografia ocupa a largura total no topo do Hero, seguida imediatamente pelo painel; o título reduz, o CTA ocupa a largura disponível e a faixa institucional se reorganiza com divisores horizontais em telas estreitas. A partir de 1280 px o painel é sobreposto sobre a região esquerda, com imagem à direita. Todos os controles ficam acessíveis a partir de 320 px, com alvos de pelo menos 44 px.

Acessibilidade: um `h1` por página, marcos `banner`/`navigation`/`main`/`contentinfo`, rótulos nomeados, foco visível, contraste AA, texto alternativo descritivo, `aria-expanded`/`aria-controls` no menu “Mais”, fechamento por Escape e clique externo, gerenciamento de foco no menu móvel e respeito a `prefers-reduced-motion`. O CTA com seta declara `data-action-icon` para a auditoria de ornamentos.

G2 registrado para a referência declarada e aprovada por Elessandro / EPMDEVTECH no brief de 2026-11-24.
