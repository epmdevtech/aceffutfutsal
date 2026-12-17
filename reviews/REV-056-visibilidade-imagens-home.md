# REV-056 — Visibilidade das fotos e marcas na Home

| Campo | Registro |
| --- | --- |
| Escopo | [SPEC-055](../specs/SPEC-055-visibilidade-imagens-home.md) · [TASK-060](../tasks/TASK-060-visibilidade-imagens-home.md) |
| Ambiente | Build público servido em `localhost:5219`, com o HTML igual a `dist/index.html` |
| G4 | Concluído |
| G5 | Aprovado por Elessandro / EPMDEVTECH em 17/12/2026 |

| Critério | Resultado |
| --- | --- |
| CA-01 | As seis imagens mantiveram opacidade 1 na preparação, durante a chegada à viewport e no repouso em 390 × 844 e 1440 × 900. Cinco animaram no celular e seis no desktop na amostra individual. A foto exibida diretamente também permaneceu opaca. O estado final ficou sem transformação e não houve overflow na rolagem medida. |
| CA-02 | Foco concluiu a entrada e Enter abriu o lightbox. Acesso direto a `/#galeria` deixou as imagens no estado final. O link de Apoiadores preservou o destino. Os três fallbacks, movimento reduzido, JavaScript desativado e observador indisponível, conservaram opacidade integral e geometria estável nos dois viewports. |
| CA-03 | Build público, lint direcionado, TypeScript e formatação passaram. Playwright registrou 9 aprovações e 1 salto previsto no desktop. `/galeria` e `/apoiadores` não receberam o novo efeito. |
| CA-04 | Os seis alertas `buried-raster` reportados na Home deixaram de aparecer. Impeccable 4.13.16 registrou zero findings principais em 1280 × 800, 390 × 844 e 1440 × 900. Em 390 × 844 permaneceram duas notas consultivas de títulos fora do recorte, já registradas na [REV-055](REV-055-impeccable-home.md). |

## Auditoria das rotas públicas

O Impeccable verificou oito rotas públicas e o HTML da 404 em 390 × 844 e 1440 × 900. Nenhuma rota apresentou `buried-raster`. Houve 39 findings principais no celular e 35 no desktop. Em cada viewport, 32 ocorrências repetem o texto geográfico do Header e os três textos do Footer nas oito páginas fora da Home. Os demais findings são seis rótulos de Formação a 10 px no celular, o rótulo “Localização” em Matrículas nos dois tamanhos e dois achados no desktop do artigo (selo editorial e comprimento de linha). O detector listou dez notas consultivas no celular e quatro no desktop.

O Playwright verificou as mesmas páginas nos dois viewports, com HTTP 200 nas oito rotas públicas, HTTP 404 em uma URL inexistente, sem overflow horizontal nem erros JavaScript. As demais rotas foram auditadas em modo somente leitura.

## Aceite G5

Elessandro / EPMDEVTECH respondeu “aprovado” em 17/12/2026 e autorizou o commit após a apresentação do candidato local e da auditoria das rotas públicas.
