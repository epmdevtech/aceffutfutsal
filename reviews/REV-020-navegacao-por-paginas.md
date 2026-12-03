# REV-020 — Navegação por páginas e Home compacta

- SPEC [SPEC-019](../specs/SPEC-019-navegacao-por-paginas.md).
- Tarefa [TASK-022](../tasks/TASK-022-navegacao-por-paginas.md).
- Design [DESIGN-018](../specs/DESIGN-018-navegacao-por-paginas.md).
- G5 aprovado por Elessandro / EPMDEVTECH em 2026-12-03.

## Escopo para revisão

A Home usa o Hero e a faixa institucional como entrada. Cabeçalho, painel móvel e rodapé compartilham os destinos. Formação reúne metodologia e categorias, e Matrículas reúne contato, polos e perguntas frequentes. A disponibilidade da Equipe e da Galeria segue os respectivos catálogos e os modos de publicação.

## Evidências

- Build público e `prototype` gerados com os mesmos componentes de conteúdo e navegação. O build público tem oito URLs indexáveis e a prévia tem nove rotas de conteúdo com `noindex`. O endereço `/equipe` responde 200 na apresentação e 404 no build público sem cadastro oficial.
- Vitest registrou 51 testes aprovados. O QA inclui TypeScript, lint, formato e auditoria de identidade.
- A matriz Playwright inclui navegação desktop/móvel, foco no menu, skip link, histórico, recarga, links antigos, categoria na página e mensagem de matrícula, galeria, carrossel e HTML estático com JavaScript desativado.
- No público, 184 casos passaram na execução completa e 45 foram pulados pelas condições da suíte. O caso de enquadramento excedeu o timeout com recargas a cada largura. A verificação passou nas nove larguras após reutilizar as páginas abertas, sem alterar o build sob teste. Na prévia, 55 casos passaram e 20 foram pulados conforme modo e viewport.
- Inspeção em Chromium a 320, 390, 768, 1280, 1440 e 1920 px percorreu as oito páginas da prévia com um H1 por página, sem overflow horizontal ou erro JavaScript. As capturas de Home, Formação, Equipe e painel móvel estão no diretório local de evidências.
- Contêineres ativos para inspeção local em `http://localhost:5219/` (apresentação) e `http://127.0.0.2:5219/` (build público). Capturas e logs em `.sdd/evidencias/navegacao/`.

## Pendências de revisão

- Validação humana independente do design, do código e do percurso com leitor de tela específico. O QA automatizado verificou nomes acessíveis, títulos e estado atual do menu no Chromium.

## Aceite de 2026-12-03

Elessandro / EPMDEVTECH aprovou em conversa o escopo apresentado para a revisão do candidato local 1.0.0. Aceite da navegação por páginas no recorte local apresentado. [Registro do lote](../.sdd/28-pareceres-candidato-publico.md) · [QA integrado](REV-033-regressao-integrada.md)
