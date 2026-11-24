import fs from 'fs';
import path from 'path';
import { loadEnv } from 'vite';
import { publishedPosts } from '../src/data/posts';

const DIST_DIR = path.resolve(process.cwd(), 'dist');
const BASE_HTML_PATH = path.join(DIST_DIR, 'index.html');
const SITE_URL = (
  loadEnv('production', process.cwd(), 'VITE_').VITE_SITE_URL ||
  'https://aceffutfutsal.com.br'
).replace(/\/+$/, '');

interface PageMetadata {
  route: string;
  title: string;
  description: string;
  canonical: string;
  image: string;
  imageAlt: string;
  type: 'website' | 'article';
  publishedAt?: string;
  modifiedAt?: string;
  author?: string;
  section?: string;
  tags?: string[];
  prerenderHtml: string;
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

export function generateStaticPages(): void {
  if (!fs.existsSync(BASE_HTML_PATH)) {
    throw new Error(
      `Arquivo base dist/index.html não encontrado! Execute "vite build" antes de gerar as páginas.`
    );
  }

  const baseHtml = fs.readFileSync(BASE_HTML_PATH, 'utf-8');
  const pages: PageMetadata[] = [];

  // 1. Home
  pages.push({
    route: '/',
    title:
      'ACEFF Futsal | Formação de Atletas da Iniciação ao Rendimento em Toledo - PR',
    description:
      'Mais que futsal, formação para a vida. Conheça as categorias de base, treinos, competições e galeria de fotos da ACEFF Futsal em Toledo – Paraná.',
    canonical: `${SITE_URL}/`,
    image: `${SITE_URL}/images/hero/hero-champion.webp`,
    imageAlt: 'Equipe da ACEFF Futsal comemorando conquista de troféu',
    type: 'website',
    prerenderHtml: `
      <main class="min-h-screen bg-slate-950 text-slate-100">
        <header class="py-20 px-4 text-center">
          <h1 class="text-4xl md:text-6xl font-black text-amber-500 uppercase tracking-tight">MAIS QUE FUTSAL. FORMAÇÃO PARA A VIDA.</h1>
          <p class="mt-4 text-xl text-slate-300 max-w-2xl mx-auto">Da iniciação ao rendimento, formando atletas dentro e fora das quadras em Toledo – Paraná.</p>
        </header>
      </main>
    `
  });

  // 2. Notícias Listing
  pages.push({
    route: '/noticias',
    title: 'Notícias e Atualizações | ACEFF Futsal',
    description:
      'Acompanhe as últimas notícias, resultados de campeonatos, eventos e comunicados oficiais da ACEFF Futsal em Toledo – PR.',
    canonical: `${SITE_URL}/noticias`,
    image: `${SITE_URL}/images/championships/campeao-equipe.webp`,
    imageAlt: 'Notícias e campeonatos da ACEFF Futsal',
    type: 'website',
    prerenderHtml: `
      <main class="min-h-screen bg-slate-950 text-slate-100 py-16 px-4 max-w-6xl mx-auto">
        <h1 class="text-3xl md:text-5xl font-black text-amber-500">Notícias e Campeonatos</h1>
        <p class="mt-2 text-slate-300">Acompanhe as rodadas, conquistas e eventos da ACEFF Futsal.</p>
        <div class="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          ${publishedPosts
            .map(
              (p) => `
            <article class="p-6 rounded-xl bg-slate-900 border border-slate-800">
              <span class="text-xs font-semibold text-amber-500">${escapeHtml(p.frontmatter.category)}</span>
              <h2 class="mt-2 text-xl font-bold"><a href="/noticias/${p.frontmatter.slug}">${escapeHtml(p.frontmatter.title)}</a></h2>
              <p class="mt-2 text-sm text-slate-400">${escapeHtml(p.frontmatter.description)}</p>
              <time class="mt-4 block text-xs text-slate-500">${p.frontmatter.publishedAt}</time>
            </article>
          `
            )
            .join('')}
        </div>
      </main>
    `
  });

  // 3. Competições
  pages.push({
    route: '/campeonatos',
    title: 'Competições e Campeonatos | ACEFF Futsal',
    description:
      'Histórico de participações, títulos e desenvolvimento esportivo dos atletas da ACEFF em campeonatos de futsal.',
    canonical: `${SITE_URL}/campeonatos`,
    image: `${SITE_URL}/images/championships/volta-olimpica.webp`,
    imageAlt: 'Equipe da ACEFF Futsal dando volta olímpica com troféu',
    type: 'website',
    prerenderHtml: `
      <main class="min-h-screen bg-slate-950 text-slate-100 py-16 px-4 max-w-6xl mx-auto">
        <h1 class="text-3xl md:text-5xl font-black text-amber-500">Competições e Conquistas</h1>
        <p class="mt-2 text-slate-300">O histórico de dedicação e espírito esportivo da ACEFF Futsal em quadra.</p>
      </main>
    `
  });

  // 4. Cada notícia individual pré-renderizada
  for (const post of publishedPosts) {
    const slug = post.frontmatter.slug;
    pages.push({
      route: `/noticias/${slug}`,
      title: `${post.frontmatter.title} | ACEFF Futsal`,
      description: post.frontmatter.description,
      canonical: `${SITE_URL}/noticias/${slug}`,
      image: `${SITE_URL}${post.frontmatter.cover}`,
      imageAlt: post.frontmatter.coverAlt,
      type: 'article',
      publishedAt: post.frontmatter.publishedAt,
      modifiedAt: post.frontmatter.updatedAt || post.frontmatter.publishedAt,
      author: post.frontmatter.author,
      section: post.frontmatter.category,
      tags: post.frontmatter.tags,
      prerenderHtml: `
        <article class="min-h-screen bg-slate-950 text-slate-100 py-16 px-4 max-w-4xl mx-auto">
          <nav aria-label="Breadcrumb" class="text-xs text-slate-400 mb-6 flex gap-2">
            <a href="/" class="hover:underline">Início</a> &gt;
            <a href="/noticias" class="hover:underline">Notícias</a> &gt;
            <span class="text-slate-200">${escapeHtml(post.frontmatter.category)}</span>
          </nav>
          <header class="mb-8">
            <span class="inline-block px-3 py-1 bg-amber-500/10 text-amber-500 rounded-full text-xs font-semibold mb-3">
              ${escapeHtml(post.frontmatter.category)}
            </span>
            <h1 class="text-3xl md:text-5xl font-extrabold text-slate-100 leading-tight">
              ${escapeHtml(post.frontmatter.title)}
            </h1>
            <p class="mt-4 text-lg text-slate-300 leading-relaxed">${escapeHtml(post.frontmatter.description)}</p>
            <div class="mt-4 flex items-center gap-4 text-xs text-slate-400 border-b border-slate-800 pb-4">
              <span>Por <strong>${escapeHtml(post.frontmatter.author)}</strong></span>
              <span>•</span>
              <time datetime="${post.frontmatter.publishedAt}">Publicado em ${post.frontmatter.publishedAt}</time>
              <span>•</span>
              <span>Leitura de ~${post.readingTimeMinutes} min</span>
            </div>
          </header>
          <figure class="my-8 rounded-xl overflow-hidden border border-slate-800">
            <img src="${post.frontmatter.cover}" alt="${escapeHtml(post.frontmatter.coverAlt)}" class="w-full h-auto object-cover max-h-[500px]" />
            <figcaption class="p-3 text-xs text-slate-400 bg-slate-900 text-center">${escapeHtml(post.frontmatter.coverAlt)}</figcaption>
          </figure>
          <div class="prose prose-invert prose-slate max-w-none text-slate-200 leading-relaxed space-y-4">
            ${post.htmlContent}
          </div>
        </article>
      `
    });
  }

  // Generate HTML for each page
  for (const page of pages) {
    let html = baseHtml;

    // Replace Title
    html = html.replace(
      /<title>.*?<\/title>/i,
      `<title>${escapeHtml(page.title)}</title>`
    );

    // Replace or insert meta description
    if (html.includes('<meta name="description"')) {
      html = html.replace(
        /<meta name="description" content=".*?"\s*\/?>/i,
        `<meta name="description" content="${escapeHtml(page.description)}" />`
      );
    } else {
      html = html.replace(
        '</head>',
        `  <meta name="description" content="${escapeHtml(page.description)}" />\n</head>`
      );
    }

    // Replace or insert Canonical
    if (html.includes('<link rel="canonical"')) {
      html = html.replace(
        /<link rel="canonical" href=".*?"\s*\/?>/i,
        `<link rel="canonical" href="${page.canonical}" />`
      );
    } else {
      html = html.replace(
        '</head>',
        `  <link rel="canonical" href="${page.canonical}" />\n</head>`
      );
    }

    // Generate Open Graph & Twitter Cards
    const ogTags = `
  <!-- Open Graph / SEO -->
  <meta property="og:type" content="${page.type}" />
  <meta property="og:title" content="${escapeHtml(page.title)}" />
  <meta property="og:description" content="${escapeHtml(page.description)}" />
  <meta property="og:url" content="${page.canonical}" />
  <meta property="og:site_name" content="ACEFF Futsal" />
  <meta property="og:image" content="${page.image}" />
  <meta property="og:image:alt" content="${escapeHtml(page.imageAlt)}" />
  ${page.publishedAt ? `<meta property="article:published_time" content="${page.publishedAt}" />` : ''}
  ${page.author ? `<meta property="article:author" content="${escapeHtml(page.author)}" />` : ''}
  ${page.section ? `<meta property="article:section" content="${escapeHtml(page.section)}" />` : ''}

  <!-- Twitter Cards -->
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${escapeHtml(page.title)}" />
  <meta name="twitter:description" content="${escapeHtml(page.description)}" />
  <meta name="twitter:image" content="${page.image}" />
    `;

    // Schema.org JSON-LD
    let jsonLd = '';
    if (page.type === 'article') {
      jsonLd = `
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    "headline": "${escapeHtml(page.title)}",
    "description": "${escapeHtml(page.description)}",
    "image": ["${page.image}"],
    "datePublished": "${page.publishedAt}",
    "dateModified": "${page.modifiedAt || page.publishedAt}",
    "author": {
      "@type": "Organization",
      "name": "${escapeHtml(page.author || 'ACEFF Futsal')}",
      "url": "${SITE_URL}"
    },
    "publisher": {
      "@type": "Organization",
      "name": "ACEFF Futsal",
      "logo": {
        "@type": "ImageObject",
        "url": "${SITE_URL}/images/brand/logo.webp"
      }
    },
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": "${page.canonical}"
    }
  }
  </script>
      `;
    } else {
      jsonLd = `
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "SportsClub",
    "name": "ACEFF Futsal",
    "alternateName": "Associação Cultural e Esportiva de Futsal de Toledo",
    "url": "${SITE_URL}",
    "logo": "${SITE_URL}/images/brand/logo.webp",
    "image": "${SITE_URL}/images/hero/hero-champion.webp",
    "description": "Formação de atletas de futsal da iniciação ao rendimento em Toledo – PR.",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Av. Egydio Gerônymo Munaretto, 4000",
      "addressLocality": "Toledo",
      "addressRegion": "PR",
      "postalCode": "85911-000",
      "addressCountry": "BR"
    }
  }
  </script>
      `;
    }

    html = html.replace('</head>', `${ogTags}\n${jsonLd}\n</head>`);

    // Inject prerender HTML inside #root
    html = html.replace(
      '<div id="root"></div>',
      `<div id="root">${page.prerenderHtml}</div>`
    );

    // Determine target file path
    let targetPath: string;
    if (page.route === '/') {
      targetPath = path.join(DIST_DIR, 'index.html');
    } else {
      const routeDir = path.join(DIST_DIR, page.route.slice(1));
      fs.mkdirSync(routeDir, { recursive: true });
      targetPath = path.join(routeDir, 'index.html');
    }

    fs.writeFileSync(targetPath, html, 'utf-8');
    console.log(`✓ Página pré-renderizada gerada: ${targetPath}`);
  }

  // Generate sitemap.xml
  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${SITE_URL}/</loc>
    <changefreq>daily</changefreq>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>${SITE_URL}/noticias</loc>
    <changefreq>daily</changefreq>
    <priority>0.9</priority>
  </url>
  <url>
    <loc>${SITE_URL}/campeonatos</loc>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>
  ${publishedPosts
    .map(
      (p) => `
  <url>
    <loc>${SITE_URL}/noticias/${p.frontmatter.slug}</loc>
    <lastmod>${p.frontmatter.updatedAt || p.frontmatter.publishedAt}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>`
    )
    .join('')}
</urlset>
`;

  fs.writeFileSync(path.join(DIST_DIR, 'sitemap.xml'), sitemapXml, 'utf-8');
  console.log(
    `✓ Sitemap gerado em dist/sitemap.xml (${publishedPosts.length + 3} URLs públicas).`
  );

  // Generate robots.txt
  const robotsTxt = `User-agent: *
Allow: /

Sitemap: ${SITE_URL}/sitemap.xml
`;
  fs.writeFileSync(path.join(DIST_DIR, 'robots.txt'), robotsTxt, 'utf-8');
  console.log(`✓ robots.txt gerado em dist/robots.txt.`);
}

// Always run when invoked
generateStaticPages();
