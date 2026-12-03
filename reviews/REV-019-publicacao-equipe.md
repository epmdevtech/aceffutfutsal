# REV-019 — Publicação da equipe oficial

- SPEC: [SPEC-018](../specs/SPEC-018-publicacao-equipe.md)
- Tarefa: [TASK-021](../tasks/TASK-021-publicacao-equipe.md)
- Design: [DESIGN-017](../specs/DESIGN-017-publicacao-equipe.md)
- G5 aprovado por Elessandro / EPMDEVTECH em 2026-12-03.

## Escopo da revisão

Conferir a seleção única de conteúdo em Vite e SSG. Na edição pública sem equipe oficial, a Home segue de Metodologia para Galeria e o cabeçalho e o rodapé omitem o atalho Equipe. Na prévia combinada, conferir o aviso, os dez retratos, a navegação no carrossel e o foco no carrossel.

Avaliar se o catálogo oficial mantém prioridade, se os textos e arquivos de demonstração ficam fora do pacote público e se a entrega preserva os demais percursos do portal.

## Evidências de G4

- `pnpm build` e `pnpm build:prototype` geraram HTML pré-renderizado e os respectivos bundles. O pacote padrão omite dados, aviso, seção, atalhos de Equipe e retratos fictícios. A prévia tem dez retratos e o aviso.
- Build da etapa `preview` do Dockerfile com contexto filtrado dos arquivos do projeto. No contêiner sem rede externa, Home, Galeria, Notícias e JavaScript responderam 200. O retrato de demonstração respondeu 404. A pasta `.sdd` ficou fora da imagem.
- `pnpm audit:design`, `pnpm lint`, `pnpm format:check`, `pnpm typecheck` e `pnpm test` passaram, com 51 testes unitários aprovados.
- `pnpm test:e2e --workers 4` registrou 172 testes aprovados e 48 pulados pelas condições da suíte no build padrão. Os cinco testes `@prototype` passaram e verificaram o aviso, a navegação, o foco, as teclas do carrossel e os dez retratos.
- Após regenerar os builds, os dez testes do arquivo `team-identity.spec.ts` selecionados para o build padrão passaram. Os cinco testes da prévia também passaram novamente. Os relatórios HTML locais estão em `.sdd/evidencias/equipe/`.
- A equipe oficial teve prioridade nos dois modos em teste complementar com dado sintético em memória. O diretório publicado foi gerado com o catálogo vazio da Aceffut.
- Evidência visual local em `.sdd/evidencias/equipe/`. Teste de responsividade com terceiros bloqueados, movimento reduzido, oito larguras e comparação com o baseline da auditoria.
- Comparação pixel a pixel com a auditoria encontrou o primeiro viewport idêntico em 320, 375, 390, 768, 1024, 1280, 1440 e 1920 px. A página ficou mais curta com a saída do carrossel do build público. As capturas não registraram overflow horizontal nem erros JavaScript.

| Critério | Resultado do QA |
| --- | --- |
| CA-EQ-01 | O HTML e o JavaScript públicos passaram pela inspeção de conteúdo. As dez URLs de retratos retornaram 404 no Playwright e a Home ficou sem seção ou atalhos de Equipe. |
| CA-EQ-02 | A prévia renderizou o aviso e os dez retratos. O Playwright validou as interações em cinco larguras. A prioridade do catálogo oficial foi verificada com um perfil sintético. |
| CA-EQ-03 | A suíte pública cobriu galeria, formação, notícias, apoiadores e matrícula. |
| CA-EQ-04 | A inspeção dos dois builds confirmou a mesma seleção no HTML pré-renderizado, no navegador e nos arquivos de retrato. |

## Aceite de 2026-12-03

Elessandro / EPMDEVTECH aprovou em conversa o escopo apresentado para a revisão do candidato local 1.0.0. Aceite da seleção de Equipe nos dois modos. Perfis e retratos demonstrativos ficam na prévia combinada. [Registro do lote](../.sdd/28-pareceres-candidato-publico.md) · [QA integrado](REV-033-regressao-integrada.md)
