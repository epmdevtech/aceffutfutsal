# DISC-046 — Sistema fotográfico e evolução da galeria

```yaml
id: DISC-046
status: approved
owner: EPMDEVTECH
created: 2026-12-17
approved_at: 2026-12-17
design: DESIGN-047
related: [SPEC-005, SPEC-006, SPEC-015, SPEC-017, SPEC-044, SPEC-046, SPEC-050]
```

## Problema e público

As fotos reais da Aceffut já têm enquadramentos editoriais, mas cada seção define o próprio acabamento. A galeria completa tem colunas independentes e proporções naturais, porém usa cantos retos, intervalos de 10 px e duas colunas já em 390 px. Os cards de Notícias têm aproximação no hover, enquanto as miniaturas da galeria não oferecem resposta fotográfica equivalente. Sem JavaScript, as fotos da galeria aparecem, mas o botão que abre cada ampliação depende do React. [Inventário renderizado](../docs/audits/photography/README.md)

Famílias e comunidade esportiva precisam reconhecer o acervo em diferentes rotas, encontrar a foto de interesse em tela pequena e abrir a ampliação por toque ou teclado. A equipe editorial precisa acrescentar fotos ao catálogo existente e manter suas autorizações, descrições e pontos focais.

## Restrições confirmadas

- O checkout `bbbc923` e a ADR-0002 definem React 19, Vite, pré-renderização e Cloudflare Workers com Static Assets. Aplicar o pedido de preservar a arquitetura à stack em uso. [ADR-0002](../adr/0002-stack-frontend-ssg.md)
- O solicitante esclareceu que `galeria.webp` e `masonry-grid.tsx` eram exemplos. O briefing escrito orienta a composição e as interações. O acervo autorizado do projeto serve à validação visual.
- Preservar a geometria da Hero, os enquadramentos aprovados, a linha do tempo de Notícias, o escudo, as marcas e as regras público/prévia. Manter os originais e as fontes de dados existentes.
- O trabalho começa com um piloto na galeria completa. A aplicação global depende da validação do componente compartilhado e dos gates G2 e G3. Publicação, páginas novas e migração de stack ficam fora do escopo.

## Hipóteses para o G2

1. Um token de fotografia com valor inicial de 8 px, derivado de `--radius-panel`, pode uniformizar apenas os containers de recorte. A Hero conserva o recorte geométrico. Sobreposição intencional de Formação deve ser avaliada no piloto visual antes de qualquer ajuste.
2. Evoluir `GalleryMasonry` com intervalos de 12 a 16 px e uma coluna abaixo de 640 px. Comparar o grid atual, que posiciona em ordem de topo e preserva o DOM, com CSS Multi-column, cuja primeira coluna é lida verticalmente. A ordem de Tab, a sequência filtrada e o acesso aos originais sem JavaScript fazem parte da decisão.
3. A galeria resumida da Home pode compartilhar o recorte e a interação, mantendo o mosaico editorial aprovado pela SPEC-015. Uma troca de composição na Home deverá ser avaliada explicitamente no G2.
4. Aplicar zoom leve às fotos acionáveis. Reservar Tilt a miniaturas da galeria completa com mouse preciso, hover e movimento habilitado. O Scroll Reveal compartilhado continua responsável pela entrada e pelo fallback; o lightbox conserva a foto integral, a origem do foco e a sequência filtrada.

## Sucesso verificável

- Comparativo em nove resoluções com número de colunas, gap, raio computado, proporção natural e ausência de overflow. Comparar a Home e as páginas internas por família fotográfica e justificar as exceções.
- Preservar a ordem editorial, filtros, teclado, toque, zoom a 200%, movimento reduzido, acesso ao arquivo sem JavaScript e fallback de animação. Validar com Playwright e QA manual aplicável.
- Comparar peso de imagens, requisições, LCP, CLS e fluidez sob condições equivalentes. Usar dados isolados para 1, 6, 12, 30 e 50 ou mais itens. Repetir Impeccable e documentar avisos preexistentes.

## Handoff de discovery

- **Estado.** G1 aprovado. A auditoria captura o candidato integrado local e separa as superfícies públicas das exclusivas da prévia.
- **Próximo passo.** Revisar o estudo comparativo do [DESIGN-047](DESIGN-047-sistema-fotografico.md) no G2. A SPEC e a TASK de implementação seguem o fluxo do projeto.
- **Evidência.** [Baseline, inventário e matriz](../docs/audits/photography/README.md).

## Aprovação G1

Elessandro / EPMDEVTECH respondeu “aprovo” em 17/12/2026 ao pedido de aceite do discovery e da preparação do piloto visual para G2.
