# Contraste e operação

Em 390 × 844, axe-core 4.12.1 executou as regras disponíveis com tags WCAG A/AA até 2.2 nos oito destinos e nos dois fallbacks. Registrou zero violações automáticas. Duas verificações de contraste exigiram julgamento: .hero__arrow e .formation-panel__number. A seta acompanha o texto explícito do CTA em fundo creme sólido. O número contornado fica sobre fotografia, tem aria-hidden="true" em FormationSection.tsx:135 e repete os dígitos da categoria identificada por texto no painel. A razão local varia conforme a imagem; N/D para um valor único. A checagem manual deve confirmar se qualquer informação essencial depende desse número. [Resultados e estados](evidence/measurements/interactions.json)

Texto normal requer 4,5:1. Texto grande (24 CSS px regular ou cerca de 18,67 CSS px em negrito) e componentes/gráficos cujo contorno é necessário, 3:1. Comparar sem arredondar antes da decisão. Bordas ornamentais não têm a mesma exigência de um campo ou indicador essencial. Usar indicador de foco visível e sem obstrução. [WCAG 2.2, critérios 1.4.3, 1.4.11, 2.4.7 e 2.4.11](https://www.w3.org/TR/WCAG22/)

## Matriz de pares sólidos

Razão = (L maior + 0,05)/(L menor + 0,05), com luminância sRGB linearizada conforme WCAG. Resultado indica adequação para cada uso hipotético do par.

| Uso | Primeiro plano | Fundo | Razão | Texto normal | Texto grande / limite funcional |
|---|---|---|---:|---|---|
| CTA atual | #FFFFFF | #700C12 | 12.00:1 | Passa | Passa |
| Hover primário | #FFFFFF | #59090E | 14.28:1 | Passa | Passa |
| Pressionado / footer | #FFFFFF | #420609 | 16.64:1 | Passa | Passa |
| Links do footer | #F3E7E8 | #420609 | 13.80:1 | Passa | Passa |
| CTA do Hero (texto / fundo) | #790E20 | #F2EFEC | 9.67:1 | Passa | Passa |
| Foco branco do CTA / painel | #FFFFFF | #790E20 | 11.07:1 | Passa | Passa |
| Qualificador do Hero | #D0AE5F | #790E20 | 5.22:1 | Passa | Passa |
| Método | #C6A04A | #390D14 | 6.87:1 | Passa | Passa |
| Texto auxiliar / superfície | #71686A | #F7F5F5 | 4.97:1 | Passa | Passa |
| Borda ornamental / branco | #E4DCDD | #FFFFFF | 1.35:1 | Falha | Falha |
| Referência de vermelho proposta | #FFFFFF | #B71C1C | 6.57:1 | Passa | Passa |
| Dourado de referência sobre branco (e inverso) | #D4AF37 | #FFFFFF | 2.10:1 | Falha | Falha |
| CTA dourado proposto | #17100F | #D4AF37 | 8.94:1 | Passa | Passa |
| CTA com dourado já usado | #17100F | #D0AE5F | 8.86:1 | Passa | Passa |
| Contorno do CTA dourado / painel | #D0AE5F | #790E20 | 5.22:1 | Passa | Passa |
| Foco vinho / painel vinho | #700C12 | #790E20 | 1.08:1 | Falha | Falha |
| Erro / branco | #A11626 | #FFFFFF | 7.90:1 | Passa | Passa |
| Sucesso / superfície | #166534 | #ECF8EF | 6.53:1 | Passa | Passa |

## Estados

- **Foco e teclado.** O CTA do Hero recebeu outline branco sólido de 3 px. Menu e lightbox abriram por Enter e fecharam por Escape com foco devolvido. Seta alterou a categoria selecionada. A navegação ativa usa sublinhado, a aba tem marcador e a galeria, peso e linha sob o filtro. O painel mobile precisa continuar fechando ao mudar de breakpoint.
- **Hover e active.** O Hero alterna creme/branco e mantém texto bordô. A diferença visual é sutil; validar em dispositivo apontador sem confundir hover, foco e estado pressionado. Os valores no log são instantâneos, as regras de destino estão em hero.css:90–102. Ações globais têm tons próprios e o rodapé redefine aliases para o fundo escuro.
- **Disabled e erro.** BackToTop começa oculto e desabilitado, passa a disponível após rolagem e voltou ao topo no ensaio. A classe global usa opacidade 0,65 para primário desabilitado. Busca vazia apresenta mensagem e recuperação. O mapa e a cópia têm feedback textual. Preservar nomes, ícones e texto de estado para visão de cores reduzida.
- **Imagem e overlay.** Título e CTA principais estão sobre painel opaco. O número de Formação é o caso de contraste variável. Checar as seis categorias, fotos claras/escuras e seleção do texto alternativo. Telas com daltonismo simulado, ampliação e leitura assistiva permanecem validação humana. Os pares insuficientes da tabela descrevem restrições de uso; o teste não encontrou texto branco sobre CTA dourado no build público.
