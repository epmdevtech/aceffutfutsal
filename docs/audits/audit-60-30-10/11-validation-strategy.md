# Validação, reprodução e handoff

## Reprodução do baseline

A revisão auditada é 439dfc91f9da58b7ca144d49f23659d39cf0ab2b. A árvore estava limpa no início. O build foi feito numa cópia de git archive HEAD em /tmp, com node_modules já instalado. O pnpm do ambiente tentou escrever seu lock de gerenciador em caminho somente leitura. Foram executados os mesmos passos do package.json diretamente no diretório temporário:

```sh
node --import tsx scripts/validate-content.ts
node_modules/.bin/vite build
node --import tsx scripts/generate-pages.ts
node_modules/.bin/vite preview --host 127.0.0.1 --port 5219 --strictPort
```

O build concluiu com um post publicado, oito URLs e artefatos CSS/JS de 69,59/427,59 kB (13,93/126,11 kB gzip). A tentativa de servir a prévia encontrou a porta já ocupada por um sitemap vazio. O Chromium executou HTML, CSS e JavaScript do dist isolado com requisições atendidas pelo interceptador do Playwright. A coleta bloqueou origens externas. A máscara auxiliar foi aplicada só no navegador e gravada separadamente da captura visual. O teste não mede latência de servidor nem status de produção.

Com o mesmo build, a partir da raiz do checkout e com os utilitários já instalados:

```sh
AUDIT_DIR=docs/audits/audit-60-30-10/evidence
node "$AUDIT_DIR/capture.cjs" "$AUDIT_DIST"
node "$AUDIT_DIR/interactions.cjs" "$AUDIT_DIST" "$AXE_JS"
python3 "$AUDIT_DIR/inventory.py"
python3 "$AUDIT_DIR/measure.py"
```

AUDIT_DIST aponta para o dist público isolado. AXE_JS aponta para axe.min.js 4.12.1 já disponível no cache local. Python usa Pillow. Capturas inicio e pagina são da mesma rota e largura. As quatro imagens estado-* registram menu, lightbox, categoria e busca vazia. dom.json contém a versão do navegador, as caixas e os valores computados. As comparações quantitativas usam distribuicao.csv e máscaras *-mask.png. Conservar uma cópia do baseline antes de repetir a coleta para o TO-BE.

## Matriz para a futura TASK

| Verificação | Como executar e evidência | Condição de aceite |
|---|---|---|
| Diff visual e responsivo | Mesmas oito URLs, 404 e artigo ausente; cinco tamanhos desta auditoria, mais 320, 389/390, 767/768 e 1279/1280 nos componentes afetados. Capturar página e dobra, menu aberto, abas e diálogo. | Revisar diferenças com design humano. Zero overflow horizontal inadvertido, fotos sem distorção, CTA e foco sem obstrução. |
| Navegação e links | Percorrer links do header desktop/mobile, rodapé, âncoras antigas, CTA, rotas reais, href do canal externo, voltar do artigo e recuperar de 404. tests/e2e/header-navigation.spec.ts e prerender.spec.ts. | Rótulo e destino coerentes, mesmo conjunto público, slug inexistente com 404 no servidor real, e HTML inicial legível sem JS. |
| Jornada de família | Selecionar cada Sub, conferir categoria na mensagem, tentar cópia permitida e negada, navegar aos polos, alternar mapa e FAQ. | Idade e categoria legíveis, CTA encaminha ao perfil correto, feedback textual e endereço disponível com e sem tiles. |
| Conteúdo editorial | Busca, filtros, resultado vazio e limpeza, notícia, compartilhamento, galeria/lightbox, patrocinadores e modalidade de prévia. | Fotos corretas; teclado opera abrir, anterior/próximo e fechar; catálogo público exclui materiais não aprovados. |
| Contraste e acessibilidade | Reexecutar axe por rota e estado aberto, registrar inconclusivos; medir pares reais no DOM em repouso, hover, foco e pressionado. Avaliar limite de controle, disabled, texto sobre fotos e indicação não cromática. | 4,5:1 ou 3:1 conforme o uso, foco visível. Revisar falhas com teclado, zoom 200/400%, movimento reduzido, simulação de deficiência cromática, NVDA ou VoiceOver. |
| Distribuição e identidade | Reexecutar scripts com a mesma foto e largura. Comparar mapa de mídia e delta de UI por página; avaliar primeiro o método e o painel selecionado. | Registrar explicação para cada desvio relevante, garantir hierarquia de ação e reconhecer o escudo. Sem aprovação por percentual isolado. |
| Performance | Comparar build, gzip, fontes, imagens responsivas e Lighthouse móvel em condições fixas; ao menos três execuções por versão, comparar medianas de LCP e CLS com a referência do projeto. | Investigar diferenças repetíveis, aplicar budgets vigentes e anexar traces em caso de regressão. Tempo de captura interceptada não é métrica de campo. |
| Qualidade integrada | pnpm validate:content, typecheck, lint, test, audit:design, build e test:e2e nos modos previstos pela SPEC, usando a porta cadastrada. | QA rastreável no review da TASK, G5 humano e handoff. Nesta auditoria executou-se build/validação de conteúdo e os ensaios isolados, sem reexecutar a suíte integral. |

## Handoff — 13/12/2026 — discovery cromático

**Estado:** auditoria documental concluída com ressalvas, aguardando decisão humana.

**Feito:** build isolado, inventário de código e marca, 50 cenários em Chromium, capturas, classificação de pixels, teste de acessibilidade e interações selecionadas; sete lacunas vinculadas a itens de backlog e quatro ondas.

**Pendente:** confirmar referência de marca, julgar contraste variável sobre foto, entrevistar famílias e escolher variantes. Produção, dispositivos físicos, tecnologias assistivas e estados bem-sucedidos de serviços externos não foram validados neste recorte.

**Decisões:** escopo público do build no SHA indicado; previews só como dependência futura. Composição medida por área com e sem mídia. Revisão humana deve resolver o papel do ouro frente à SPEC histórica.

**Riscos:** mudança global de --accent pode afetar textos em fundo branco; forçar percentual de ouro pode confundir controles e resultados; acervo variável afeta comparações.

**Próximo passo:** Elessandro e a instituição avaliam B01, G02 e as duas variantes de CTA em G1/G2. Uma nova SPEC deve identificar rotas, estados e critérios aprovados antes de implementação.

**Arquivos tocados:** exclusivamente este diretório docs/audits/audit-60-30-10, incluindo scripts e evidências. Estado canônico da aplicação preservado.
