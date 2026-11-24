# DESIGN-005 — ACEFF em imagens

```yaml
id: DESIGN-005
status: approved
owner: EPMDEVTECH
approvers: [Elessandro / EPMDEVTECH]
discovery: DISC-005
related: [SPEC-005, TASK-008]
created: 2026-11-24
level: AA
```

## Composição e fluxo

Título “ACEFF em imagens” e subtítulo “Jogos, conquistas e momentos que fazem parte da nossa trajetória.” em uma superfície clara com os tokens do projeto. As capturas fornecidas orientam a hierarquia, a disposição assimétrica e o CTA central.

No desktop, CSS Grid organiza uma foto principal à esquerda, duas menores acima de uma foto complementar à direita e mais duas fotos na base. As linhas acompanham as proporções e usam pontos focais revisados por foto. No tablet, a grade simplifica para duas ou três colunas. No mobile, a imagem principal ocupa toda a linha e as demais se ajustam em uma ou duas colunas. Listas filtradas curtas se reagrupam sem vazios artificiais.

| Posição | Fotografia candidata | Razão editorial |
| --- | --- | --- |
| Principal | `conquista-trofeu.webp` | Celebração coletiva e troféu. Revisar recorte estreito |
| Complementar | `atleta-conducao-bola.webp` | Ação individual com bola |
| Complementar | `volta-olimpica.webp` | Equipe em movimento no ginásio |
| Complementar | `comemoracao-gol.webp` | Reação em quadra |
| Base | `formacao-time-quadra.webp` | Atletas reunidos, com ponto focal no grupo |
| Base | `familia-aceffut.webp` | Equipe e comunidade |

A curadoria é candidata. A composição final usa apenas os itens autorizados e com recorte validado. O inventário contém as fotografias da ACEFF que cumprem o papel das referências, com seu próprio enquadramento.

## Interação e estados

- Filtros Todos, Campeonatos, Jogos, Comemorações, Atletas e Institucional em botões tipográficos com `aria-pressed`, foco visível e linha discreta no ativo. Permitir quebra natural em telas estreitas.
- A própria imagem abre o lightbox. Usar texto alternativo descritivo e nome acessível, com legendas somente onde houver contexto confirmado.
- Lightbox em fundo sólido, imagem inteira, indicador de posição quando útil, controles funcionais, setas direcionais, Escape, foco inicial e retorno ao acionador.
- Filtragem vazia recebe mensagem concisa e opção de retornar a Todos. Itens sem elegibilidade ficam fora da composição pública.
- O CTA bordô “Ver galeria completa” leva a `/galeria` se o acervo aprovado justificar a página. A rota usa a mesma fonte e o mesmo lightbox.

## Validação visual

Verificar composição, recortes, focos, legibilidade e contraste nos oito viewports. Usar fotografias reais com suas cores originais, priorizar espaçamento e hierarquia e excluir faixas sobre as miniaturas, lupa repetida, cards decorativos e gradientes.

**G2** · Aprovado por Elessandro / EPMDEVTECH em 2026-11-24.
