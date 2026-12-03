# SPEC-031 — Destinos editoriais da Home

```yaml
id: SPEC-031
owner: EPMDEVTECH
created: 2026-12-03
status: verified
discovery: DISC-030
design: DESIGN-030
adrs: [ADR-0002]
tasks: [TASK-034]
approvers: [Elessandro / EPMDEVTECH]
approved_at: 2026-12-03
```

Aplicar o [DESIGN-030](DESIGN-030-destinos-editoriais-da-home.md) ao build público e à prévia `prototype`. Esta SPEC complementa a composição da Home da [SPEC-019](SPEC-019-navegacao-por-paginas.md) com o bloco editorial. O recorte de Notícias e Conquistas continua definido pelas [SPEC-024](SPEC-024-acervo-esportivo.md) e [SPEC-025](SPEC-025-integracao-editorial.md). Publicação editorial, conteúdo novo, infraestrutura e deploy ficam fora do escopo.

| ID | Critério de aceite |
| --- | --- |
| CA-HOME-01 | No build público, a Home mostra a notícia publicada mais recente e o link para `/noticias`. O HTML e o React omitem o link de Conquistas e as notícias em revisão enquanto forem inelegíveis. |
| CA-HOME-02 | A prévia usa a notícia elegível mais recente e oferece `/conquistas` quando a rota existe. O HTML estático e o React mostram os mesmos links. A prévia preserva `noindex, nofollow`, sitemap vazio e bloqueio no `robots.txt`. |
| CA-HOME-03 | Quando o catálogo de notícias está vazio, o destaque e o acesso à listagem são omitidos. Conquistas continua acessível se a rota estiver disponível. Quando ambos os destinos estão indisponíveis, o bloco é omitido. |
| CA-HOME-04 | Os destinos elegíveis podem ser abertos por teclado e com JavaScript desativado. Todos os links do bloco têm foco visível e área de interação de ao menos 44 px. A Home não tem rolagem horizontal entre 320 e 1920 px e os CTAs do Hero para Matrículas e Sobre seguem operáveis. |

## Verificação de 2026-12-03

Aceite dos destinos editoriais da Home e das condições de visibilidade nos dois builds locais. [Parecer G5](../reviews/REV-032-destinos-editoriais-da-home.md#aceite-de-2026-12-03).
