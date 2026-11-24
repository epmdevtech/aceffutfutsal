// src/content/schemas/post.ts
import { z } from 'zod';

export const POST_CATEGORIES = [
  'Campeonatos',
  'Jogos e resultados',
  'Conquistas',
  'Atletas em destaque',
  'Eventos',
  'Formação esportiva',
  'Notícias institucionais'
] as const;

export type PostCategory = (typeof POST_CATEGORIES)[number];

export const PostFrontmatterSchema = z.object({
  title: z.string().min(5, 'Título deve ter pelo menos 5 caracteres'),
  slug: z
    .string()
    .min(3, 'Slug deve ter pelo menos 3 caracteres')
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'Slug deve ser em formato kebab-case'),
  description: z
    .string()
    .min(10, 'Descrição deve ter pelo menos 10 caracteres'),
  category: z.enum(POST_CATEGORIES),
  publishedAt: z
    .string()
    .regex(
      /^\d{4}-\d{2}-\d{2}$/,
      'Data de publicação deve seguir formato AAAA-MM-DD'
    ),
  updatedAt: z
    .string()
    .regex(
      /^\d{4}-\d{2}-\d{2}$/,
      'Data de atualização deve seguir formato AAAA-MM-DD'
    )
    .optional(),
  author: z.string().default('ACEFF Futsal'),
  cover: z.string().min(1, 'Caminho da imagem de capa é obrigatório'),
  coverAlt: z
    .string()
    .min(5, 'Texto alternativo da capa deve ter pelo menos 5 caracteres'),
  tags: z.array(z.string()).min(1, 'Pelo menos uma tag é necessária'),
  status: z.enum(['draft', 'published']).default('published')
});

export type PostFrontmatter = z.infer<typeof PostFrontmatterSchema>;

export interface Post {
  frontmatter: PostFrontmatter;
  content: string;
  htmlContent: string;
  readingTimeMinutes: number;
}
