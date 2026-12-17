# Fluxo editorial

1. Crie o arquivo Markdown em `src/content/posts/` com `status: draft`, seguindo o [guia de conteúdo](CONTENT_GUIDE.md).
2. Confirme participantes, datas, citações, resultados e autorização de uso da foto com a instituição.
3. Execute `pnpm validate:content`. Abra `pnpm dev` para conferir as páginas públicas.
4. Depois da revisão editorial, altere o status para `published`. Execute `pnpm build` e confira o HTML do artigo em `dist/noticias/<slug>/index.html`, além do sitemap e da imagem de compartilhamento.
5. Envie para revisão no fluxo de Git do projeto. A publicação em produção usa o procedimento de [deploy](DEPLOYMENT.md).

Os rascunhos ficam no repositório e são excluídos do JavaScript de produção, do HTML e do sitemap. Para alterar um artigo existente, mantenha o slug e atualize `updatedAt`.

Para revisão na prévia combinada, use `status: review` e execute `pnpm build:prototype`. Preencha `achievementIds` quando a matéria tratar de resultados cadastrados em Conquistas. A validação verifica IDs desconhecidos ou repetidos. A prévia mostra o aviso editorial e os vínculos em ambos os sentidos.

Ao liberar uma nota vinculada, registre a data em `publishedAt` e marque a nota e cada resultado citado como `published`. O build público inclui a nota quando todas essas aprovações estão registradas. [SPEC-025](../specs/SPEC-025-integracao-editorial.md)

## Conferência da grade de Notícias

O build insere automaticamente cada publicação elegível no ano de `publishedAt` em `/noticias`. A prévia inclui as notas em revisão em um grupo separado após os períodos publicados. Mantenha o título e o resumo do frontmatter claros, informe a categoria e preencha `cover` com a imagem local autorizada e `coverAlt` com uma descrição fiel. Confira em celular e desktop se rostos, troféus e contexto permanecem no recorte 16:9. [SPEC-049](../specs/SPEC-049-grade-editorial-noticias.md) · [SPEC-050](../specs/SPEC-050-linha-do-tempo-noticias.md)

Depois do build, abra `/noticias` e o endereço individual da nova matéria. Confira a ordem por data, a busca, a categoria, a capa inicial e os links com JavaScript desabilitado. A prévia mantém o aviso editorial nas notas em revisão. Quando o catálogo crescer, use as métricas de carregamento e os testes de descoberta para avaliar a necessidade de paginação.
