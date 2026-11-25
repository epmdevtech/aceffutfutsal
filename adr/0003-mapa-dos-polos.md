# ADR-0003 — Cartografia interativa da seção Localização

Status: proposta de implementação para a SPEC-013 · 2026-11-25

O iframe existente corresponde ao modo de um único local do Google Maps. O conteúdo incorporado pertence a outra origem e o iframe não expõe controle de câmera ou de seleção de marcadores ao React. A seção precisa controlar dois pontos e manter o estado unificado.

A implementação local usa a grade Web Mercator e os mosaicos raster padrão do OpenStreetMap em um componente React de escopo restrito. A preferência por nenhuma dependência adicional evita alterar o lockfile ou a infraestrutura. Os mosaicos são solicitados diretamente do navegador, quando o mapa se aproxima da área visível, apenas para a área exibida. A requisição conserva o Referer do navegador, usa o cache HTTP padrão e a atribuição permanece visível. A rota continua sendo aberta no Google Maps por URL de direções.

O servidor público de mosaicos é de melhor esforço. Os endereços, a cópia e as rotas permanecem disponíveis em caso de indisponibilidade dos mosaicos.

Fontes: [Google Maps Embed](https://developers.google.com/maps/documentation/embed/embedding-map) · [Política de mosaicos OpenStreetMap](https://operations.osmfoundation.org/policies/tiles/)
