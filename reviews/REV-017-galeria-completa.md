# REV-017 — Masonry da galeria completa

```yaml
id: REV-017
task: TASK-018
spec: SPEC-015
type: design+code
reviewer: Elessandro / EPMDEVTECH
author: Codex
date: 2026-11-25
result: pending
```

- [x] A comparação com a captura anterior confirmou que os vazios intermediários vinham da quebra por linhas de Flexbox. A composição de `/galeria` agora tem colunas independentes com intervalos de 10 px. A referência da Home fornece largura, filtro e acabamento.
- [x] As 12 fotos de revisão carregaram com a proporção natural, sem recorte. Foram conferidos enquadramentos horizontais, verticais, rostos e troféus.
- [x] Playwright verificou 320, 390, 768, 1024, 1366 e 1440 px, todas as categorias, ordem visual, sequência por teclado e lightbox e retorno de foco. As posições foram comparadas antes e depois de decodificar as miniaturas.
- [x] Capturas isoladas sem overflow horizontal, imagens quebradas ou erros de console. Build da prévia, tipagem, ESLint e Prettier dos arquivos pertinentes.
- [ ] Aceite humano G5.

Capturas e medições na [TASK-018](../tasks/TASK-018-galeria-completa.md).
