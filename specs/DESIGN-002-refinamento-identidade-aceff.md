# DESIGN-002 — Refinamento da identidade visual ACEFF

```yaml
id: DESIGN-002
title: Refinamento da identidade visual ACEFF
status: approved
owner: EPMDEVTECH
approvers: [Elessandro / EPMDEVTECH]
discovery: DISC-002
related: [DESIGN-001, SPEC-002, TASK-005]
created: 2026-11-24
updated: 2026-11-24
level: AA
```

## Direção visual

O escudo WebP existente permanece em cabeçalho e rodapé. Use superfícies claras para leitura, vinho profundo na moldura da navegação e fundo escuro na ampliação de fotos. Mantenha a família de sistema e a escala esportiva da tipografia, com caixa alta seletiva nos títulos e rótulos. Use a fotografia do hero com sobreposição sólida ajustada por contraste. A exceção de gradiente fotográfico exige evidência de necessidade e registro.

| Tela ou região | Ajuste localizado |
| --- | --- |
| Cabeçalho, menu e rodapé | Vinho profundo, marca original, estados de navegação por cor e indicação visível. Remover transparência decorativa, blur, brilho e sombra de CTA |
| Hero | Manter foto e alinhamento. Bordô no CTA de matrícula e variante secundária legível sobre a imagem. Eliminar degradê de texto, chips e ícones redundantes |
| Home | Manter ordem e colunas existentes. Dar acabamento editorial a Sobre, Formação, Metodologia, Competições, Atletas, Galeria, Apoiadores, Matrícula, FAQ e Localização. Substituir caixas repetidas por agrupamentos abertos onde os títulos e a ordem já orientam a leitura |
| Notícias, artigo e campeonatos | Superfícies claras, títulos grafite, categorias discretas, mídia e cards funcionais. Preservar busca, filtro, compartilhamento e links internos |
| Galeria, matrícula e localização | Filtro selecionado em bordô, lightbox escuro, campos claros com borda visível. Preservar navegação por teclado, feedback de cópia, endereço e fallback do contato |
| Estado indisponível | Explicar busca sem resultados, artigo ausente, mapa indisponível e canal alternativo com ações de recuperação contextuais |

## Paleta proposta

| Papel | Valor | Uso |
| --- | --- | --- |
| Primária | `#700C12` | CTA e links |
| Vinho profundo | `#420609` | Cabeçalho, rodapé e ação pressionada |
| Vermelho esportivo | `#981B24` | Destaques e estados |
| Escuro | `#210809` | Lightbox e fundo escuro |
| Branco | `#FFFFFF` | Superfícies e texto sobre vinho |
| Superfície | `#F7F5F5` | Seções claras |
| Texto | `#252122` | Texto principal |
| Texto secundário | `#71686A` | Texto secundário em superfícies claras |
| Divisor | `#E4DCDD` | Divisores e bordas decorativas |
| Hover primário | `#59090E` | Hover com texto branco |
| Destaque suave | `#F3E7E8` | Seleção de texto e hover secundário |

A borda de campo e os indicadores de foco precisam de contraste próprio em relação às cores adjacentes. O bordô serve de anel sobre fundos claros. Em vinho e sobre foto, validar um indicador claro com contraste medido. Erro, sucesso, atenção e informação mantêm papéis funcionais.

## Iconografia, geometria e texto

- Manter Lucide React, com importações nominais, traço consistente e `currentColor`. Usar 16 px em apoio, 20 px em controles e 24 px quando o tamanho da ação exigir. Preservar ícones de menu, diálogo, galeria, FAQ, busca, mapa, cópia e redes sociais.
- Aplicar cores sólidas e raios contidos aos botões. Usar “Conheça a ACEFF”, “Informações sobre matrículas”, “Ver campeonatos” e “Ler notícia” quando correspondentes ao destino. O formulário deve indicar o destino e a etapa real da mensagem.
- Usar “Formação no futsal em Toledo” como hipótese de título do hero. Confirmar com o responsável se “Mais que futsal, formação para a vida” é slogan institucional antes de substituir ou preservar como slogan.
- Remover chips, emojis, setas e adornos sem função. Manter categorias, indicadores de seleção e feedback que orientam decisões.

## Aceite visual

- [ ] Home e páginas internas reconhecíveis lado a lado em 390 e 1366 px, com mesma ordem, mídia e hierarquia.
- [ ] Reflow e controles utilizáveis em 320, 375, 390, 414, 768, 1024, 1366, 1440 e 1920 px.
- [ ] Estados padrão, hover, foco, pressionado, selecionado, erro e sucesso distinguíveis.
- [ ] Contraste de texto e controles, foco sem obstrução, teclado, nomes acessíveis, leitor de tela e movimento reduzido verificados conforme [WCAG 2.2](https://www.w3.org/TR/WCAG22/).
- [ ] Comparação de capturas evidencia a retirada de adornos e a preservação da estrutura.

## Aprovação G2

Elessandro / EPMDEVTECH aprovou o G2 em 2026-11-24 na conversa da TASK-005. A proposta revisa a direção cromática aprovada em [DESIGN-001](DESIGN-001-site-institucional.md) para o escopo da TASK-005.
