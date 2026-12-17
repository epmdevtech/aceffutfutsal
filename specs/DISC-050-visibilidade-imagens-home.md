# DISC-050 — Visibilidade das fotos e marcas na Home

| Campo | Registro |
| --- | --- |
| Estado | G1 aprovado |
| Perfil | `default`, autonomia A2 |
| Ambiente | Home local em `http://localhost:5219/`, branch `develop` |
| Referência vigente | [SPEC-046](SPEC-046-expansao-scroll-reveal.md) e [DESIGN-042](DESIGN-042-expansao-scroll-reveal.md) |

## Problema e público

O Impeccable reportou seis ocorrências de `buried-raster`: três fotos secundárias da galeria e os logotipos Vertys, Primato e Omegasat. Em 390 × 844 e 1440 × 900, o Playwright confirmou que as seis imagens já haviam carregado e estavam com opacidade 0, no estado `prepared`, abaixo da primeira dobra. As seis chegaram à opacidade 1 quando percorridas. Com movimento reduzido ou JavaScript desativado, já tinham opacidade 1 antes da rolagem.

Quem percorre a Home deve conseguir ver as fotos e identificar as marcas desde o primeiro momento em que entram na tela, inclusive ao rolar rapidamente. O efeito atual de entrada com opacidade explica os alertas, mas não representa ocultação permanente.

## Resultado pretendido

Manter as fotos secundárias e marcas elegíveis da Home visíveis na preparação, durante a entrada e no repouso. A proposta para G2 é preservar a entrada única por rolagem com movimento discreto e opacidade integral. Reutilizar o controlador vigente e delimitar a alteração aos papéis editoriais apontados, independentemente da ordem dos itens ou de futuras substituições no catálogo. Preservar geometria, recortes, links, lightbox, acessibilidade e as rotas dedicadas.

O sucesso será verificado no Impeccable somente em `/` e no Playwright nas duas larguras medidas, em rolagem, movimento reduzido e HTML sem JavaScript. A configuração do detector permanece a mesma e os demais efeitos ficam fora do recorte.

## Handoff do G1

Linha de base reproduzida e recorte definido. Elessandro / EPMDEVTECH respondeu “aprovo” em 17/12/2026 ao pedido de aprovação do G1. O [DESIGN-051](DESIGN-051-visibilidade-imagens-home.md) segue para revisão G2.
