# DESIGN-048 — Redesign de Sobre a Aceffut

```yaml
id: DESIGN-048
status: approved
owner: EPMDEVTECH
created: 2026-12-17
approved_at: 2026-12-17
discovery: DISC-047
accessibility: WCAG 2.2 AA
```

## Composição

Os três PNGs fornecidos por Elessandro são o alvo de composição desktop. As fotografias WebP e os textos aprovados no projeto são a fonte de conteúdo. Aplicar o desenho apenas a `#sobre`, `#historia` e `#pilares`, preservando o bloco de indicadores e o restante da rota.

| Seção | 1440 × 900 | 768 × 1024 e 390 × 844 |
| --- | --- | --- |
| Sobre e Idealizadores | Off-white em toda a seção. Colunas equilibradas, centralizadas na altura, com 48–64 px entre elas. H1 bordô, introdução, divisor dourado, H2 “Idealizadores” e a frase com Ironei e Joel à esquerda. À direita, foto atual em `PhotoFrame`, com a chapa bordô deslocada atrás e o filete dourado de 1–2 px visível à direita e embaixo. | Texto antes da foto. Reservar o espaço do deslocamento dentro do container. Conservar os rostos e o troféu ao ajustar o recorte. |
| Marcos | Faixa bordô de ponta a ponta, H2 branco alinhado ao container. Três colunas com datas douradas acima de uma linha contínua, círculos no início de cada coluna e títulos, descrições e links abaixo. Alinhar a base dos links. Traços de quadra nas extremidades com 8–15% de opacidade. | Lista cronológica com linha e círculos à esquerda e data, título, descrição e link em sequência à direita. Manter a data estadual em 2022. |
| Pilares | Off-white. Título e accordion à esquerda, ocupando cerca de 45% do grid. Fotografia com legenda à direita, em caixa estável próxima de 1,6:1. Divisores finos, título ativo e sinais em bordô. | Título e accordion em uma coluna. A fotografia com legenda aparece dentro do painel ativo, após a descrição, com dimensões reservadas. |

As colunas entram a partir de 1024 px. Usar `--page-gutter`, `--font-display` e a fonte institucional de corpo. Aplicar H1 de 40–64 px, H2 de 32–48 px, H3 de 22–28 px e corpo de 16–18 px. Reservar 72–96 px de respiro vertical no desktop e 40–56 px no celular. Reusar `--surface`, `--brand-primary`, `--brand-white`, `--hero-gold`, `--border` e `--photo-radius`. Manter as superfícies claras predominantes, a faixa de marcos bordô e o dourado nos detalhes.

## Conteúdo, estados e movimento

- **Idealizadores.** Usar a introdução já publicada e “Ironei e Joel seguem à frente da associação.” A frase identifica os dois professores. Usar `/images/institutional/idealizadores.webp`, com os derivados, o alt e as dimensões originais. O recorte pode adaptar a caixa à referência desde que rostos e troféu permaneçam inteiros e a imagem mantenha sua proporção.
- **Marcos.** Manter `ol`, `time` e links legislativos com seus destinos, rótulos, leis e descrições do catálogo. A linha decorativa usa o Line Reveal existente e os três marcos usam o stagger compartilhado. Os efeitos rodam uma vez. Foco, fragmento, movimento reduzido e ausência de JavaScript deixam o conteúdo imediatamente visível.
- **Pilares.** Reutilizar os três textos vigentes. Formação integral recebe `treino-quadra.webp` e a legenda “Treinamento e instrução técnica no ginásio.” Integração familiar recebe `familia-aceffut.webp` e a legenda “Pais, responsáveis e atletas reunidos na quadra.” Esporte e comunidade recebe `conquista-trofeu.webp`, com o alt do acervo e a proposta de legenda “Atletas da Aceffut erguem o troféu.” Preservar os pontos focais e as variantes originais.
- **Accordion.** Formação integral abre inicialmente. A ativação de outro item troca descrição, imagem e legenda em conjunto, mantendo um painel ativo. O controle alterna entre + e −. A abertura dura 280 ms e a fotografia troca em crossfade de 350 ms, com a caixa reservada antes da decodificação. Em movimento reduzido, ambas as trocas são imediatas. Os textos e as fotografias correspondentes devem ser alcançáveis no HTML estático sem JavaScript.

## Acessibilidade e conferência

Preservar H1, H2, H3 e as âncoras existentes. Os controles de expansão têm nome e estado anunciados, associação ao painel, foco visível e operação por Tab, Enter e Espaço. Usar área de toque de pelo menos 44 px. Verificar contraste AA de texto, foco e controles, reflow a 320 px e zoom a 200%. Os traços de quadra e os sinais + e − são decorativos. Conferir as fotos, o retorno direto aos fragmentos, os três destinos legislativos e a estabilidade da caixa fotográfica nos estados aberto e em transição.

Referências visuais locais: [Idealizadores](</home/elessandro/Imagens/aceffutsal/Sobre/Fundadores da Aceffut com troféu-1.png>) · [Marcos](</home/elessandro/Imagens/aceffutsal/Sobre/Linha do tempo da Aceffut-2.png>) · [Pilares](</home/elessandro/Imagens/aceffutsal/Sobre/Pilares da Aceffut no futsal-3.png>).

## Aprovação G2

Elessandro / EPMDEVTECH respondeu “aprovo” em 17/12/2026 ao pedido de aceite do DESIGN-048. A [SPEC-052](SPEC-052-redesign-sobre.md) segue para G3.
