import fs from 'fs';
import path from 'path';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { loadEnv } from 'vite';
import { formatDate } from '../src/lib/utils';
import { publishedPosts } from '../src/data/posts';
import { HeroSection } from '../src/features/home/HeroSection';
import { SponsorsSection } from '../src/features/home/SponsorsSection';
import { GallerySection } from '../src/features/home/GallerySection';
import { getGallery, GALLERY_DEMO_MODE } from './gallery';
import {
  copySponsorPreviewAssets,
  getSponsorWall,
  SPONSOR_DEMO_MODE
} from './sponsor-wall';

const mode =
  [SPONSOR_DEMO_MODE, GALLERY_DEMO_MODE].find((mode) =>
    process.argv.includes(`--${mode}`)
  ) ?? 'production';
const demo = mode !== 'production';
const DIST_DIR = path.resolve(demo ? `build/${mode}` : 'dist');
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

function generateStaticPages(): void {
  if (!fs.existsSync(BASE_HTML_PATH)) {
    throw new Error(
      `Arquivo base ${BASE_HTML_PATH} não encontrado! Execute "vite build" antes de gerar as páginas.`
    );
  }

  const template = fs.readFileSync(BASE_HTML_PATH, 'utf-8');
  const sponsorWall = getSponsorWall(mode);
  const gallery = getGallery(mode);
  if (mode === SPONSOR_DEMO_MODE)
    copySponsorPreviewAssets(sponsorWall, DIST_DIR);
  const baseHtml = demo
    ? template.replace(
        '</head>',
        '<meta name="robots" content="noindex, nofollow" />\n</head>'
      )
    : template;
  const pages: PageMetadata[] = [];

  // 1. Home
  pages.push({
    route: '/',
    title: 'ACEFF Futsal | Formação no futsal em Toledo',
    description:
      'Conheça a ACEFF Futsal em Toledo, veja fotos e notícias e saiba como consultar as turmas de futsal.',
    canonical: `${SITE_URL}/`,
    image: `${SITE_URL}/images/hero/hero-champion.webp`,
    imageAlt: 'Equipe da ACEFF Futsal comemorando conquista de troféu',
    type: 'website',
    prerenderHtml: `
      <main id="main-content" class="min-h-screen bg-background text-foreground">
        ${renderToStaticMarkup(createElement(HeroSection))}
        <section id="sobre" class="mx-auto max-w-3xl px-4 py-12 text-center">
          <h2 class="text-2xl font-bold">Sobre a ACEFF Futsal</h2>
          <p class="mt-3 text-muted">Formação esportiva pelo futsal em Toledo, Paraná.</p>
          <nav aria-label="Links da ACEFF" class="mt-6 flex flex-wrap justify-center gap-4">
            <a class="text-accent underline" href="/noticias">Ver notícias</a>
            <a class="text-accent underline" href="/campeonatos">Ver campeonatos</a>
            <a id="matricula" class="text-accent underline" href="https://www.instagram.com/aceffutfutsal/">Fale com a ACEFF pelo Instagram</a>
          </nav>
        </section>
        ${renderToStaticMarkup(createElement(GallerySection, { gallery }))}
        ${renderToStaticMarkup(createElement(SponsorsSection, { wall: sponsorWall }))}
      </main>
    `
  });

  if (gallery.full.length > 0) {
    const cover = gallery.home[0];
    pages.push({
      route: '/galeria',
      title: 'ACEFF em imagens | Galeria de fotos',
      description:
        'Jogos, conquistas e momentos que fazem parte da nossa trajetória.',
      canonical: `${SITE_URL}/galeria`,
      image: `${SITE_URL}${cover.src}`,
      imageAlt: cover.alt,
      type: 'website',
      prerenderHtml: `<main id="main-content">${renderToStaticMarkup(createElement(GallerySection, { gallery, complete: true }))}</main>`
    });
  }

  // 2. Notícias Listing
  pages.push({
    route: '/noticias',
    title: 'Notícias e Atualizações | ACEFF Futsal',
    description:
      'Notícias e artigos sobre a ACEFF Futsal, formação esportiva e competições em Toledo.',
    canonical: `${SITE_URL}/noticias`,
    image: `${SITE_URL}/images/championships/campeao-equipe.webp`,
    imageAlt: 'Notícias e campeonatos da ACEFF Futsal',
    type: 'website',
    prerenderHtml: `
      <main class="min-h-screen bg-background text-foreground py-16 px-4 max-w-6xl mx-auto">
        <h1 class="text-3xl md:text-5xl font-black text-accent">Notícias da ACEFF</h1>
        <p class="mt-2 text-muted">Notícias sobre formação, atividades e competições da ACEFF Futsal.</p>
        <div class="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          ${publishedPosts
            .map(
              (p) => `
            <article class="p-6 rounded-panel bg-surface border border-line">
              <span class="text-xs font-semibold text-accent">${escapeHtml(p.frontmatter.category)}</span>
              <h2 class="mt-2 text-xl font-bold"><a href="/noticias/${p.frontmatter.slug}">${escapeHtml(p.frontmatter.title)}</a></h2>
              <p class="mt-2 text-sm text-muted">${escapeHtml(p.frontmatter.description)}</p>
              <time class="mt-4 block text-xs text-muted">${formatDate(p.frontmatter.publishedAt)}</time>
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
      'Consulte as publicações sobre competições da ACEFF Futsal em Toledo.',
    canonical: `${SITE_URL}/campeonatos`,
    image: `${SITE_URL}/images/championships/volta-olimpica.webp`,
    imageAlt: 'Equipe da ACEFF Futsal dando volta olímpica com troféu',
    type: 'website',
    prerenderHtml: `
      <main class="min-h-screen bg-background text-foreground py-16 px-4 max-w-6xl mx-auto">
        <h1 class="text-3xl md:text-5xl font-black text-accent">Competições da ACEFF</h1>
        <p class="mt-2 text-muted">Acompanhe as informações sobre campeonatos da ACEFF.</p>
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
        <article class="min-h-screen bg-background text-foreground py-16 px-4 max-w-4xl mx-auto">
          <nav aria-label="Breadcrumb" class="text-xs text-muted mb-6 flex gap-2">
            <a href="/" class="hover:underline">Início</a> &gt;
            <a href="/noticias" class="hover:underline">Notícias</a> &gt;
            <span class="text-foreground">${escapeHtml(post.frontmatter.category)}</span>
          </nav>
          <header class="mb-8">
            <span class="inline-block px-3 py-1 bg-accent-soft text-accent rounded-panel text-xs font-semibold mb-3">
              ${escapeHtml(post.frontmatter.category)}
            </span>
            <h1 class="text-3xl md:text-5xl font-extrabold text-foreground leading-tight">
              ${escapeHtml(post.frontmatter.title)}
            </h1>
            <p class="mt-4 text-lg text-muted leading-relaxed">${escapeHtml(post.frontmatter.description)}</p>
            <div class="mt-4 flex items-center gap-4 text-xs text-muted border-b border-line pb-4">
              <span>Por <strong>${escapeHtml(post.frontmatter.author)}</strong></span>
              <span>•</span>
              <time datetime="${post.frontmatter.publishedAt}">Publicado em ${formatDate(post.frontmatter.publishedAt)}</time>
              <span>•</span>
              <span>${post.readingTimeMinutes} min de leitura</span>
            </div>
          </header>
          <figure class="my-8 rounded-panel overflow-hidden border border-line">
            <img src="${post.frontmatter.cover}" alt="${escapeHtml(post.frontmatter.coverAlt)}" class="w-full h-auto object-cover max-h-[500px]" />
            <figcaption class="p-3 text-xs text-muted bg-surface text-center">${escapeHtml(post.frontmatter.coverAlt)}</figcaption>
          </figure>
          <div class="article-content">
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

  const notFoundHtml = baseHtml
    .replace(
      /<title>[\s\S]*?<\/title>/i,
      '<title>Página não encontrada | ACEFF Futsal</title>'
    )
    .replace(/<meta name="description"[^>]*>/i, '')
    .replace(
      '</head>',
      demo
        ? '</head>'
        : '  <meta name="robots" content="noindex, follow" />\n</head>'
    )
    .replace(
      '<div id="root"></div>',
      `<div id="root"><main class="mx-auto max-w-xl px-4 py-16 text-center">
        <h1 class="text-3xl font-black">Página não encontrada</h1>
        <p class="mt-4 text-muted">O endereço pode ter mudado ou o conteúdo ainda não foi publicado.</p>
        <p class="mt-6"><a class="text-accent underline" href="/">Voltar ao início</a> · <a class="text-accent underline" href="/noticias">Ver notícias</a></p>
      </main></div>`
    );
  fs.writeFileSync(path.join(DIST_DIR, '404.html'), notFoundHtml, 'utf-8');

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
  ${
    gallery.full.length > 0 && !demo
      ? `<url>
    <loc>${SITE_URL}/galeria</loc>
  </url>`
      : ''
  }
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
    `✓ Sitemap gerado em ${path.relative(process.cwd(), path.join(DIST_DIR, 'sitemap.xml'))} (${publishedPosts.length + 3 + Number(gallery.full.length > 0 && !demo)} URLs).`
  );

  // Generate robots.txt
  const robotsTxt = demo
    ? 'User-agent: *\nDisallow: /\n'
    : `User-agent: *
Allow: /

Sitemap: ${SITE_URL}/sitemap.xml
`;
  fs.writeFileSync(path.join(DIST_DIR, 'robots.txt'), robotsTxt, 'utf-8');
  console.log(
    `✓ robots.txt gerado em ${path.relative(process.cwd(), path.join(DIST_DIR, 'robots.txt'))}.`
  );
}

generateStaticPages();
