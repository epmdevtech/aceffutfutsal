# Fluxo editorial

1. Crie o arquivo Markdown em `src/content/posts/` com `status: draft`, seguindo o [guia de conteúdo](CONTENT_GUIDE.md).
2. Confirme participantes, datas, citações, resultados e autorização de uso da foto com a instituição.
3. Execute `pnpm validate:content`. Abra `pnpm dev` para conferir as páginas públicas.
4. Depois da revisão editorial, altere o status para `published`. Execute `pnpm build` e confira o HTML do artigo em `dist/noticias/<slug>/index.html`, além do sitemap e da imagem de compartilhamento.
5. Envie para revisão no fluxo de Git do projeto. A publicação em produção usa o procedimento de [deploy](DEPLOYMENT.md).

Os rascunhos ficam no repositório e são excluídos do JavaScript de produção, do HTML e do sitemap. Para alterar um artigo existente, mantenha o slug e atualize `updatedAt`.

Para revisão na prévia combinada, use `status: review` e execute `pnpm build:prototype`. Preencha `achievementIds` quando a matéria tratar de resultados cadastrados em Conquistas. A validação verifica IDs desconhecidos ou repetidos. A prévia mostra o aviso editorial e os vínculos em ambos os sentidos.

Ao liberar uma nota vinculada, registre a data em `publishedAt` e marque a nota e cada resultado citado como `published`. O build público inclui a nota quando todas essas aprovações estão registradas. [SPEC-025](../specs/SPEC-025-integracao-editorial.md)
