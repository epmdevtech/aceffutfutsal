import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { marked } from 'marked';
import {
  PostFrontmatterSchema,
  type Post,
  type PostFrontmatter
} from '../src/content/schemas/post';
import { getAchievementsPresentation } from '../src/data/achievements';
import { PROTOTYPE_MODE } from './preview-modes';

const POSTS_DIR = path.resolve(process.cwd(), 'src/content/posts');
const PUBLIC_DIR = path.resolve(process.cwd(), 'public');
export function loadAndValidatePosts(): Post[] {
  if (!fs.existsSync(POSTS_DIR)) {
    throw new Error(`Diretório de posts não encontrado: ${POSTS_DIR}`);
  }

  const files = fs
    .readdirSync(POSTS_DIR)
    .filter((f) => f.endsWith('.md') || f.endsWith('.mdx'));
  const allPosts: Post[] = [];
  const slugsSeen = new Set<string>();
  const achievementIds = getEligibleAchievementIds(true);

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

    const references = new Set<string>();
    for (const id of frontmatter.achievementIds ?? []) {
      if (!achievementIds.has(id)) {
        throw new Error(`Resultado desconhecido em ${file}: ${id}`);
      }
      if (references.has(id)) {
        throw new Error(`Resultado duplicado em ${file}: ${id}`);
      }
      references.add(id);
    }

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
    const coverMissing = !fs.existsSync(coverFullPath);
    if (coverMissing) {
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
      ...(coverMissing && { coverMissing: true }),
      content: parsed.content,
      htmlContent,
      readingTimeMinutes
    });
  }

  return allPosts.sort((first, second) => {
    const firstDate =
      first.frontmatter.publishedAt ?? first.frontmatter.updatedAt ?? '';
    const secondDate =
      second.frontmatter.publishedAt ?? second.frontmatter.updatedAt ?? '';
    return secondDate.localeCompare(firstDate);
  });
}

function getEligibleAchievementIds(preview: boolean) {
  return new Set(
    getAchievementsPresentation(preview).seasons.flatMap(({ results }) =>
      results.map(({ id }) => id)
    )
  );
}

export function getSitePosts(
  mode: string,
  posts = loadAndValidatePosts()
): Post[] {
  const includeReview = mode === PROTOTYPE_MODE;
  const eligibleResults = getEligibleAchievementIds(includeReview);
  return posts.filter(({ frontmatter: { status, achievementIds = [] } }) => {
    const eligibleStatus =
      status === 'published' || (includeReview && status === 'review');
    return (
      eligibleStatus && achievementIds.every((id) => eligibleResults.has(id))
    );
  });
}
