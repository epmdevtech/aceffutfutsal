# Inventário de marca e implementação

O arquivo-fonte fotográfico do escudo, public/images/brand/icon-acefut.jpg, tem como RGB opaco mais frequente #3F0102. Na derivada aceff-crest-v2.webp usada pelo Header, o modo é #380104; em logo.webp, #390205. O ícone de toque usa uma ampla superfície #F2EFEC. As variantes comprimidas contêm múltiplos vinhos vizinhos e detalhes claros. Fotos dos uniformes têm iluminação variável. Um pixel de cada arte não define uma tinta oficial. A documentação institucional do projeto qualifica a paleta digital como interpretação a confirmar. Não foi encontrado manual cromático homologado com HEX/Pantone. [Amostras por arquivo](evidence/measurements/marca.csv) · [Design system do projeto](../../DESIGN_SYSTEM.md)

| Papel e fonte | Valores principais | Observação |
|---|---|---|
| Marca global, src/styles/globals.css:43–48 | #700C12, #420609, #981B24, #210809, #FFF, #F3E7E8 | Bordô de botões/links, vinho profundo de rodapé, estados, lightbox e seleção |
| Hero, mesma folha:50–57 | #790E20, #650D1A, #2A1114, #F2EFEC, #D0AE5F, #D2C8C2, #17100F, #6B615E | Também alimentam Header, botão de topo e polos. Nome de componente passou a representar outras áreas. |
| Leitura e feedback, mesma folha:64–79 | #F7F5F5, #252122, #71686A, #E4DCDD, #59090E, #166534, #ECF8EF, #A11626, #1E4678 | Neutros, hover, sucesso, erro e informação. Alerta sem alias global dedicado. |
| Navegação, globals.css:292,430,449,466 | #DDD6D0, #E0D8D3, #ECE6E1 | Sombra interna de 1 px e bordas locais, duas ocorrências da última cor. |
| Texto local | #514744 em about.css:2, team.css:3 e location.css:3 | Três nomes para o mesmo RGB. Candidato direto a compartilhamento. |
| Formação | formation.css:2–4,135,198–208; methodology.css:2–4 | #F7F3EF, #D4C2BF, #ECD1D3, #987C79, #390D14, #C6A04A, #E2CDD0. Overlay de 14%, contorno branco e sombra no número sobre foto. |
| Matrículas e localização | enrollment.css:2–3, location.css:2,72 | Papéis quentes #F8F5F1, #E2D3CC, #D7CBC3 e dourado do Hero no polo ativo. |
| Tema inverso e estados | globals.css:128–180; back-to-top.css:18–43 | color-mix com transparência para borda no escuro, opacity no controle inativo, texto inverso, hover e foco explícitos. |

O [inventário pesquisável](evidence/measurements/inventario.csv) localiza literais, variáveis, cores nomeadas, funções, utilitários, estilos inline e atributos SVG por linha em src, index.html e SVG públicos. O coletor conserva candidatos como text-sm e border-t para rastreio; são dimensionais. No JSX predominam aliases como text-muted, bg-background, border-field e utilitários com estados; HomeAchievements usa border-[var(--hero-gold)]. Inline em galeria, patrocinadores, mapa e formação controla posição focal, proporções, coordenadas e tamanho. Lucide herda currentColor. Não foi identificada paleta autoral em HSL ou OKLCH em src. O CSS compilado do framework pode conter notações diferentes. Contagens léxicas não entram na medição de área.

A família digital já inclui dois dourados. DESIGN-009 aprovou #D0AE5F no painel do Hero depois da restrição decorativa da SPEC-002. Esse precedente é localizado. A extensão para CTA e conquistas deve ter escopo explícito na próxima SPEC. [Design do Hero](../../../specs/DESIGN-009-hero-navegacao.md)
