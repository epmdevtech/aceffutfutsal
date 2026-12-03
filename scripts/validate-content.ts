import fs from 'fs';
import path from 'path';
import { validateGallery } from './gallery';
import { getSitePosts, loadAndValidatePosts } from './post-content';
import { getSponsorWall } from './sponsor-wall';

const OUTPUT_DATA_FILE = path.resolve(process.cwd(), 'src/data/posts.ts');

function generatePostsDataFile(): void {
  const allPosts = loadAndValidatePosts();
  const publishedPosts = getSitePosts('production', allPosts);

  const code = `// src/data/posts.ts
// Gerado automaticamente por scripts/validate-content.ts. Não edite manualmente.

import type { Post } from '@/content/schemas/post';

export const publishedPosts: Post[] = ${JSON.stringify(publishedPosts, null, 2)};

export function getPostBySlug(
  slug: string,
  posts: readonly Post[] = publishedPosts
): Post | undefined {
  return posts.find((post) => post.frontmatter.slug === slug);
}

export function getRelatedPosts(
  currentSlug: string,
  category: string,
  limit = 3,
  posts: readonly Post[] = publishedPosts
): Post[] {
  return posts
    .filter((post) => post.frontmatter.slug !== currentSlug && post.frontmatter.category === category)
    .slice(0, limit);
}
`;

  fs.writeFileSync(OUTPUT_DATA_FILE, code, 'utf-8');
  console.log(
    `✓ Validação de conteúdo concluída com sucesso: ${publishedPosts.length} posts publicados / ${allPosts.length} total.`
  );
}

validateGallery();
getSponsorWall('production');
generatePostsDataFile();
