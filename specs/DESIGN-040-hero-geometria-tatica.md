# DESIGN-040 — Sports Tactical Geometry na Hero

```yaml
id: DESIGN-040
title: Sports Tactical Geometry na Hero
status: approved
owner: EPMDEVTECH
approvers: [Elessandro / EPMDEVTECH]
approved_at: 2026-12-13
discovery: DISC-040
created: 2026-12-13
updated: 2026-12-13
level: AA
```

A referência de 1860 × 846 enviada por Elessandro define a composição. O design preserva o fundo vinho, o painel bordô abaixo da borda superior da fotografia, a ponte diagonal dourada e a foto ampla à direita. Em telas pequenas, o conteúdo e o CTA vêm primeiro. [Auditoria e baseline](DISC-040-hero-geometria-tatica.md)

## Composição e camadas

| Camada | Tratamento proposto |
| --- | --- |
| Fundo | Campo contínuo no vinho sólido de `--hero-dark`, de ponta a ponta. A faixa de indicadores em `--hero-cream` sucede o palco. |
| Geometria de quadra | Círculo parcial com eixo e ponto central na área esquerda, arco superior incompleto e duas ou três diagonais finas nas extremidades. Setas curvas tracejadas e pequenos X acompanham o espaço vazio. Usar `--hero-gold` com opacidade baixa, em geral de 12% a 25%. |
| Moldura e foto | Foto original ampla à direita, com chanfro periférico superior esquerdo. Definir os recortes sobre áreas de quadra e rede. O recorte inferior e a sobreposição preservam rostos, troféus e marcas nos uniformes. Reusar `institutionalPhotos.hero`. |
| Painel | Superfície sólida de `--hero-wine` com chanfro inferior direito e leve sobreposição à foto. Reservar uma área retangular para o texto e o anel de foco, com altura que cresce conforme o conteúdo. |
| Conteúdo interativo | Identificação, H1, descrição e CTA seguem a ordem de leitura e tabulação, antes da foto no DOM. O texto fica sobre a superfície plena do painel. |

### Contorno principal

No quadro de referência, a borda superior do painel começa perto de 16,6% da largura e 27,3% da altura. Ela encontra a diagonal perto de 47% da largura e sobe até o topo da fotografia em cerca de 54% da largura e 11% da altura. O retorno inferior acompanha a foto e o chanfro inferior do painel, perto de 92% da altura. O painel e a foto compartilham essa linha em vez de usar dois retângulos independentes.

Usar CSS Grid para a composição e SVG simples para contorno e decoração. Alinhar os vértices do SVG às mesmas transições que definem as superfícies recortadas em cada variante. O traço principal mede aproximadamente 1,5 a 2 px, em dourado com opacidade de 80% a 100%, preservado por `vector-effect="non-scaling-stroke"` quando o desenho é escalado. A foto e a superfície do painel recebem as máscaras. O texto e seus controles ficam em elementos normais acima delas. As linhas táticas ficam atrás das superfícies e longe da área fotográfica útil.

## Layout e enquadramento

| Largura | Arranjo |
| --- | --- |
| ≥1440 px | Composição assimétrica completa. Foto com aproximadamente 55–65% da largura útil, painel com 35–42% e sobreposição inicial de 4–8%. Alinhar a massa textual ao layout editorial e limitar o crescimento no ultrawide. |
| 1024–1439 px | Manter foto à direita e ponte superior. Reduzir sobreposição, recortes e espaço periférico para proteger legibilidade e rostos. Dar a prioridade da primeira dobra ao CTA. |
| 768–1023 px | Variante com contorno simplificado e conteúdo confortável. Empilhar quando a coluna lateral comprometer o texto ou a foto e confirmar que o CTA termina até y=1000 a 768 × 1024. |
| 320–767 px | Conteúdo antes da foto, com o CTA de largura útil dentro do painel. Usar recorte menor e retirar setas secundárias. A moldura compacta associa painel e imagem sem comprimir o texto. |

O teste existente marca as áreas de rostos em `[270, 90, 1012, 373]` e da taça em `[724, 365, 842, 725]` no arquivo 1170 × 780. Usar essas caixas e inspeção visual para conferir a nova máscara e a área coberta pelo painel. Ajustar `object-fit` e `object-position` por variante. O slot `sizes` acompanha a largura efetiva e conserva as opções atuais de `srcSet`, dimensões e prioridade. Manter todos os rostos, patrocinadores visíveis na cena e troféus.

## Fluxo, conteúdo e estados

| Elemento | Conteúdo ou comportamento |
| --- | --- |
| Identificação | Aceffut · Toledo, PR |
| H1 | Do primeiro / drible à alta / competição. Barlow Condensed 700, com reflow do texto quando necessário. |
| Descrição | Formação esportiva no futsal para crianças e adolescentes de 5 a 17 anos, em Toledo. |
| CTA | Informações sobre matrículas →, apontando a `/matriculas`. Dourado em repouso, creme em hover, ouro escuro pressionado e anel branco de 3 px com afastamento de 3 px no teclado. A seta é decorativa. |
| Falha da foto | O quadro mantém suas dimensões. Texto, CTA e navegação seguem disponíveis e a foto conserva seu texto alternativo. |

O CTA e o texto conservam contraste de WCAG 2.2 AA. A geometria usa `aria-hidden="true"`, SVG sem foco e `pointer-events: none`. A ordem semântica e o foco permanecem operáveis por teclado e leitor de tela. O painel deve crescer e permitir rolagem no zoom de 200%. O reflow a 320 px dispensa rolagem horizontal. A decoração é estática.

## Aceite visual

1. Conferir a composição desktop contra a referência, incluindo o alinhamento de cada chanfro, a continuidade do contorno, a relação de escala entre painel e foto e a posição dos elementos táticos.
2. Conferir a primeira dobra e a transição até os indicadores e a próxima seção nos nove tamanhos da auditoria. Validar também redimensionamento contínuo e zoom de 200%.
3. Confirmar que a fotografia autorizada mantém as áreas críticas na moldura, e que o CTA, o foco e a descrição cabem em todas as variantes.
4. Conferir o contraste do texto e do CTA e a ordem de leitura de identificação, H1, descrição, link e fotografia.

## Aprovação G2

Elessandro / EPMDEVTECH aprovou o DESIGN-040 em 13/12/2026. O aceite cobre a composição de referência com a fotografia original, suas variantes responsivas e o uso localizado do dourado no contorno e nas linhas táticas da Hero.

- [Comparação visual com a referência](http://127.0.0.5:5219/__g2/)
- [Prévia responsiva](http://127.0.0.5:5219/)
- [Capturas e verificações do estudo](../docs/audits/hero-tactical-geometry/design-review/README.md)

Na largura de referência de 1860 px, a proposta posiciona o painel em x=309 e y=230 dentro do palco, a ponte superior sobe até x=1001 e y=95 e o CTA termina em y=713. O contorno acompanha o chanfro inferior do painel. As marcas táticas ficam atrás das superfícies. A fotografia vem do catálogo original e tem enquadramento ajustado para o novo quadro.

### Handoff — 2026-12-13 — DESIGN-040

```yaml
task: null
spec: SPEC-044
from: Design
to: Elessandro / EPMDEVTECH
state: parcial
```

- **Feito.** Aceites G1 e G2 registrados. Renderização de design em container isolado e comparação com a referência. Matriz de largura, recortes, zoom nativo, contraste, teclado e toque conferidos no estudo.
- **Pendente.** Aprovação humana da SPEC-044 no G3. A validação do código real e a medição comparativa de desempenho pertencem ao G4.
- **Decisão.** Manter o palco desktop de referência na largura de 1860 px e a fotografia em composição de duas colunas a partir de 1024 px. Abaixo dessa largura, usar ordem vertical com o CTA antes da foto.
- **Próximo passo.** Registrar o aceite da SPEC-044 e abrir a tarefa de implementação.
- **Arquivos tocados.** DISC-040, DESIGN-040, PROJECT.md, knowledge/stack.md e evidências de design. A prévia usa o container `aceffut-hero-geometry-g2` e a porta registrada 5219 em `127.0.0.5`.
