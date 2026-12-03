// src/data/posts.ts
// Gerado automaticamente por scripts/validate-content.ts. Não edite manualmente.

import type { Post } from '@/content/schemas/post';

export const publishedPosts: Post[] = [
  {
    "frontmatter": {
      "title": "Da iniciação ao rendimento no futsal de base",
      "slug": "metodologia-iniciacao-ao-rendimento",
      "description": "Conheça como brincadeiras, fundamentos e trabalho em equipe ajudam na formação pelo futsal.",
      "category": "Formação esportiva",
      "publishedAt": "2026-11-15",
      "updatedAt": "2026-11-15",
      "author": "Equipe editorial EPM DevTech",
      "cover": "/images/institutional/treinador-orientacao.webp",
      "coverAlt": "Treinador orientando jovens atletas à beira da quadra de futsal",
      "tags": [
        "formacao",
        "metodologia",
        "escolinha",
        "iniciacao"
      ],
      "status": "published"
    },
    "content": "\nO futsal dá às crianças e aos jovens oportunidades de desenvolver coordenação, praticar a tomada de decisão e aprender a jogar em equipe.\n\n## Primeiros contatos com a bola\n\nBrincadeiras com bola ajudam a explorar noções de espaço, equilíbrio e ritmo. Jogos em grupos pequenos também dão mais oportunidades de tocar na bola e de aprender as regras.\n\n## Fundamentos e trabalho em equipe\n\nPasse, domínio e finalização ganham sentido em situações de jogo. Ao levantar a cabeça antes de receber a bola, por exemplo, o atleta pode encontrar um companheiro livre e decidir com mais calma.\n\nPara saber quais turmas e horários estão disponíveis em Toledo, consulte a página de [matrículas](/matriculas).\n",
    "htmlContent": "<p>O futsal dá às crianças e aos jovens oportunidades de desenvolver coordenação, praticar a tomada de decisão e aprender a jogar em equipe.</p>\n<h2>Primeiros contatos com a bola</h2>\n<p>Brincadeiras com bola ajudam a explorar noções de espaço, equilíbrio e ritmo. Jogos em grupos pequenos também dão mais oportunidades de tocar na bola e de aprender as regras.</p>\n<h2>Fundamentos e trabalho em equipe</h2>\n<p>Passe, domínio e finalização ganham sentido em situações de jogo. Ao levantar a cabeça antes de receber a bola, por exemplo, o atleta pode encontrar um companheiro livre e decidir com mais calma.</p>\n<p>Para saber quais turmas e horários estão disponíveis em Toledo, consulte a página de <a href=\"/matriculas\">matrículas</a>.</p>\n",
    "readingTimeMinutes": 1
  }
];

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
