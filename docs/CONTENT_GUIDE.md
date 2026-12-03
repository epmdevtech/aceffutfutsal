# Guia de conteúdo

Use texto factual em português do Brasil. Registre a fonte de resultados, declarações e informações sobre atletas na revisão editorial. Informações de turmas, vagas, valores e horários pendentes de confirmação podem remeter ao canal oficial.

## Frontmatter

| Campo | Preenchimento |
| --- | --- |
| `title`, `description` | Título e resumo para listagem, busca e compartilhamento |
| `slug` | Identificador único em minúsculas e com hífens |
| `category` | Uma opção do [schema de conteúdo](../src/content/schemas/post.ts) |
| `publishedAt`, `updatedAt` | Datas entre aspas em `AAAA-MM-DD`. `publishedAt` é obrigatório para `draft` e `published` e pode ficar ausente em `review`. `updatedAt` é opcional e ordena as notas em revisão sem data de publicação |
| `author` | Pessoa ou equipe responsável pelo texto |
| `cover`, `coverAlt` | Caminho sob `/images/` e descrição breve e factual |
| `tags` | Lista com pelo menos um termo pesquisável |
| `achievementIds` | Lista opcional de IDs únicos do acervo de Conquistas. Cada ID precisa existir no catálogo |
| `status` | `draft` mantém o artigo no fluxo interno, `review` oferece a nota na prévia combinada e `published` indica aceite editorial |

Use Markdown para subtítulos, listas e links. Evite HTML bruto. Dê preferência a imagens WebP do [inventário auditado](IMAGE_AUDIT.md). Descreva o que é visível na imagem e preserve os dados pessoais de crianças e adolescentes.
