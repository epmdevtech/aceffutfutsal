# DESIGN-051 — Entrada de fotos e marcas com visibilidade contínua

| Campo | Registro |
| --- | --- |
| Estado | G2 aprovado |
| Discovery | [DISC-050](DISC-050-visibilidade-imagens-home.md) |
| Referência | [DESIGN-042](DESIGN-042-expansao-scroll-reveal.md) |
| Acessibilidade | WCAG 2.2 AA aplicável |

## Comportamento na Home

| Estado | Fotos secundárias da galeria e marcas apoiadoras |
| --- | --- |
| Preparação | Opacidade integral e geometria de repouso. O navegador pode carregar as imagens de modo diferido como já faz. |
| Entrada | Uma única transição de escala suave, de cerca de 101,5% para 100%, em 350 ms no celular e 420 ms no desktop, com a curva atual. A opacidade permanece em 100%. O efeito atua na imagem, mantendo o layout, a caixa interativa e a máscara editorial existentes. |
| Repouso | Foto e marca na escala original, sem transformação residual. Preservar a proporção e o enquadramento final, a área dos links, os nomes acessíveis e o lightbox. |
| Foco, fragmento e movimento reduzido | Estado final imediato pelo controlador existente. Com JavaScript desativado ou observação indisponível, as imagens permanecem visíveis e estáveis. |

A entrada usa os papéis já identificados de fotos secundárias e marcas na Home. A primeira foto da galeria, títulos, conteúdos editoriais, outras animações e as páginas dedicadas conservam o comportamento vigente. Não há alterações no catálogo, na ordem ou nas regras do detector.

## Verificação para o G2

Em 390 × 844 e 1440 × 900, comparar repouso e entrada, medir opacidade abaixo da dobra e durante a transição, verificar a chegada rápida à seção e testar foco, lightbox e movimento reduzido. Conferir o HTML sem JavaScript e verificar Galeria e Apoiadores como controles de isolamento. Reexecutar o Impeccable exclusivamente na Home.

**Aceite G2.** Elessandro / EPMDEVTECH respondeu “aprovo” ao pedido de aprovação do DESIGN-051 em 17/12/2026. A [SPEC-055](SPEC-055-visibilidade-imagens-home.md) segue para o G3.
