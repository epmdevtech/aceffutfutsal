# DISC-049 — Cinco findings do Impeccable na Home

| Campo | Registro |
| --- | --- |
| Demanda | ACEFFUT-IMPECCABLE-FIX-005 |
| Estado | G1 aprovado |
| Perfil | `default`, autonomia A2 |
| Base | `develop` em `1cb5dff`, Home em `http://localhost:5219/` |

## Problema e usuários

Famílias e visitantes precisam ler a identificação geográfica e as orientações da Home, inclusive no cabeçalho compacto. A repetição da localização na Hero compete com a abertura, e o H1 perde espaços no texto extraído pelos intervalos entre `<br>` e texto. O Impeccable 4.13.16 confirmou cinco findings na Home.

| Finding | Linha de base |
| --- | --- |
| IMP-001 | Eyebrow “Aceffut · Toledo, PR” presente. O H1 extraído é “Do primeirodrible à altacompetição.” |
| IMP-002 | Rótulo geográfico com 8,8 px a 390 px e 9,92 px a 768 e 1440 px, tanto no normal quanto no compacto. O Playwright não encontrou escala aplicada ao elemento ou a seus ancestrais. A origem são os tamanhos explícitos em `rem`. |
| IMP-003–005 | A orientação e os dois parágrafos inferiores recebem `--footer-muted`, produzido com `color-mix`. O Impeccable reportou `#CCB6B7` sobre `#420609` nos três elementos. |

## Escopo e sucesso

Eliminar o eyebrow e corrigir o texto extraído do H1, preservando suas três linhas visuais. Aumentar o rótulo geográfico para ao menos 12 px, com 13–14 px no desktop normal. Aplicar branco quente institucional aos três textos identificados, preservando bordô, identidade, links e navegação. Como Header e Footer são compartilhados, o design precisa delimitar a aplicação dessas mudanças à Home.

Medir texto, tipografia, cor, contraste, preservação dos componentes e overflow em 390 × 844 e 1440 × 900, incluindo uma medição adicional de tablet para o mínimo tipográfico. A meta é zero findings confirmados pelo detector na Home, com build aprovado. A entrega é local e usa a stack atual React/Vite/SSG. A análise se limita à Home e aos componentes envolvidos.

## Handoff do G1

Linha de base conferida por Impeccable e Playwright na porta 5219. Elessandro / EPMDEVTECH respondeu “aprovo” em 17/12/2026 ao pedido de aceite do G1. O [DESIGN-050](DESIGN-050-impeccable-home.md) segue para revisão G2.
