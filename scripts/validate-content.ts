import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { marked } from 'marked';
import {
  PostFrontmatterSchema,
  type Post,
  type PostFrontmatter
} from '../src/content/schemas/post';
import { GalleryInventorySchema } from '../src/content/schemas/gallery';
import { galleryItems } from '../src/data/gallery';
import { getSponsorWall } from './sponsor-wall';

const POSTS_DIR = path.resolve(process.cwd(), 'src/content/posts');
const PUBLIC_DIR = path.resolve(process.cwd(), 'public');
const OUTPUT_DATA_FILE = path.resolve(process.cwd(), 'src/data/posts.ts');

export function loadAndValidatePosts(): {
  allPosts: Post[];
  publishedPosts: Post[];
} {
  if (!fs.existsSync(POSTS_DIR)) {
    throw new Error(`Diretório de posts não encontrado: ${POSTS_DIR}`);
  }

  const files = fs
    .readdirSync(POSTS_DIR)
    .filter((f) => f.endsWith('.md') || f.endsWith('.mdx'));
  const allPosts: Post[] = [];
  const slugsSeen = new Set<string>();

  for (const file of files) {
    const filePath = path.join(POSTS_DIR, file);
    const rawContent = fs.readFileSync(filePath, 'utf-8');
    const parsed = matter(rawContent);

    // Validate frontmatter with Zod
    const validationResult = PostFrontmatterSchema.safeParse(parsed.data);
    if (!validationResult.success) {
      console.error(
        `Erro de validação no arquivo ${file}:`,
        validationResult.error.format()
      );
      throw new Error(
        `Validação falhou para ${file}: ${validationResult.error.message}`
      );
    }

    const frontmatter: PostFrontmatter = validationResult.data;

    // Check slug uniqueness
    if (slugsSeen.has(frontmatter.slug)) {
      throw new Error(
        `Slug duplicado detectado: "${frontmatter.slug}" no arquivo ${file}`
      );
    }
    slugsSeen.add(frontmatter.slug);

    // Check image existence
    const cleanCoverPath = frontmatter.cover.startsWith('/')
      ? frontmatter.cover.slice(1)
      : frontmatter.cover;
    const coverFullPath = path.join(PUBLIC_DIR, cleanCoverPath);
    if (!fs.existsSync(coverFullPath)) {
      console.warn(
        `[AVISO] Imagem de capa "${frontmatter.cover}" para ${file} não encontrada em ${coverFullPath}`
      );
    }

    // Convert Markdown to HTML
    const htmlContent = marked.parse(parsed.content) as string;

    // Calculate reading time (avg 200 words per minute)
    const wordCount = parsed.content.split(/\s+/).filter(Boolean).length;
    const readingTimeMinutes = Math.max(1, Math.ceil(wordCount / 200));

    allPosts.push({
      frontmatter,
      content: parsed.content,
      htmlContent,
      readingTimeMinutes
    });
  }

  // Sort by publishedAt descending
  allPosts.sort(
    (a, b) =>
      new Date(b.frontmatter.publishedAt).getTime() -
      new Date(a.frontmatter.publishedAt).getTime()
  );

  const publishedPosts = allPosts.filter(
    (p) => p.frontmatter.status === 'published'
  );

  return { allPosts, publishedPosts };
}

export function generatePostsDataFile(): void {
  const { allPosts, publishedPosts } = loadAndValidatePosts();

  const code = `// src/data/posts.ts
// Gerado automaticamente por scripts/validate-content.ts. Não edite manualmente.

import type { Post } from '@/content/schemas/post';

export const publishedPosts: Post[] = ${JSON.stringify(publishedPosts, null, 2)};

export function getPostBySlug(slug: string): Post | undefined {
  return publishedPosts.find((p) => p.frontmatter.slug === slug);
}

export function getRelatedPosts(currentSlug: string, category: string, limit = 3): Post[] {
  return publishedPosts
    .filter((p) => p.frontmatter.slug !== currentSlug && p.frontmatter.category === category)
    .slice(0, limit);
}
`;

  fs.writeFileSync(OUTPUT_DATA_FILE, code, 'utf-8');
  console.log(
    `✓ Validação de conteúdo concluída com sucesso: ${publishedPosts.length} posts publicados / ${allPosts.length} total.`
  );
}

// Always run when invoked
GalleryInventorySchema.parse(galleryItems);
getSponsorWall('production');
generatePostsDataFile();
