# Guia de conteúdo

Use texto factual em português do Brasil. Registre a fonte de resultados, declarações e informações sobre atletas na revisão editorial. Informações de turmas, vagas, valores e horários pendentes de confirmação podem remeter ao canal oficial.

## Frontmatter

| Campo | Preenchimento |
| --- | --- |
| `title`, `description` | Título e resumo para listagem, busca e compartilhamento |
| `slug` | Identificador único em minúsculas e com hífens |
| `category` | Uma opção do [schema de conteúdo](../src/content/schemas/post.ts) |
| `publishedAt`, `updatedAt` | Datas entre aspas em `AAAA-MM-DD`. A segunda é opcional |
| `author` | Pessoa ou equipe responsável pelo texto |
| `cover`, `coverAlt` | Caminho sob `/images/` e descrição breve e factual |
| `tags` | Lista com pelo menos um termo pesquisável |
| `status` | Declare `draft` durante a revisão e `published` após aceite |

Use Markdown para subtítulos, listas e links. Evite HTML bruto. Dê preferência a imagens WebP do [inventário auditado](IMAGE_AUDIT.md). Descreva o que é visível na imagem e preserve os dados pessoais de crianças e adolescentes.
