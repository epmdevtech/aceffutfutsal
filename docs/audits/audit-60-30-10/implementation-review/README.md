# Candidato implementado · Formação e CTA da Home

O candidato resulta da SPEC-043 aprovada, com o baseline 439dfc9. O [índice do container](http://127.0.0.3:5219/__revisao/) abre os comparativos e os controles reais em Home e Formação. As oito rotas continuam disponíveis no build público. [Review REV-044](../../../../reviews/REV-044-evolucao-cromatica-aceffut.md)

A [prévia padrão da Aceffut](http://localhost:5219/) também serve a SPEC-043, em modo prototype. O container foi recriado com o build de revisão montado em modo somente leitura. O anterior permanece parado sob o nome `aceffutfutsal-acervo-previa-antes-spec-043`. Foram verificadas Home, Formação e Equipe pelo Chromium em localhost e no domínio local com a porta 5219. [Verificação do container](measurements/container-local.json)

| Evidência | Arquivo |
|---|---|
| Página inteira e dobra em cinco viewports | [Capturas do candidato](screenshots/) · [Referência de design](../design-review/README.md) |
| Geometria, cores computadas e axe de Home e Formação | [DOM](measurements/dom.json) |
| Oito rotas, duas 404, axe a 390 px e reflow a 320 px | [Regressão de rotas](measurements/routes.json) |
| Estados do Hero e interação nas seis categorias | [Interações](measurements/interactions.json) |
| Área total e área sem mídia | [Distribuição de cor](measurements/distribuicao.csv) |
| Três famílias normalizadas e neutros preservados no bruto | [Composição normalizada](measurements/normalizacao.csv) |
| Zoom nativo em 200% e 400%, tamanho efetivo, scroll e foco | [Zoom](measurements/zoom.json) |
| Token editorial, transições do Hero e árvore acessível | [Detalhes](measurements/detail.json) |
| Anúncios do CTA, do método e da seleção de categoria com leitor de tela | [Orca](measurements/orca.txt) |
| Razões de contraste | [Contrastes](measurements/contrastes.csv) |

Os cinco recortes iniciais de cada página reproduziram a referência de G2 pixel a pixel. Na página inteira de Formação, a média sem mídia passou de 25,58% para 53,49% de branco e de 69,65% para 41,80% de vermelho. O CTA a 768 × 1024 termina em y=957,73, abaixo do máximo de 1000 definido pela SPEC. Os quatro estados de CTA registrados usam as cores previstas. [Método de amostragem e normalização](../design-review/README.md#medição)

## Reprodução

Gerar o build em cópia de trabalho isolada. No público, usar node --import tsx scripts/validate-content.ts, vite build e node --import tsx scripts/generate-pages.ts. Para o catálogo elegível, usar vite build --mode prototype e node --import tsx scripts/generate-pages.ts --prototype. As prévias usam Vite com porta 5219 estrita e endereços de loopback distintos. Os scripts bloqueiam requisições externas.

Os scripts capture.cjs e verify.cjs da pasta de design aceitam ACEFF_REVIEW_URL e ACEFF_REVIEW_OUTPUT. compare.py recebe o diretório de saída e reutiliza o classificador da auditoria. check-routes.cjs e capture.cjs recebem o caminho local de axe.min.js. check-detail.cjs usa o candidato público e a prévia prototype para verificar consumidores de #514744. A suíte Playwright usou cópia temporária da configuração com o baseURL do candidato e o webServer desativado. Os projetos originais foram mantidos.
