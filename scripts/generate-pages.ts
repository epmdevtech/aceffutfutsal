import fs from 'fs';
import path from 'path';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { loadEnv } from 'vite';
import { formatDate } from '../src/lib/utils';
import { getHistoryPresentation } from '../src/data/history';
import { getIndicatorPresentation } from '../src/data/indicators';
import { publishedPosts } from '../src/data/posts';
import { getTeamPresentation } from '../src/data/team';
import { getSitePages } from '../src/app/site-pages';
import { Header } from '../src/components/layout/Header';
import { Footer } from '../src/components/layout/Footer';
import { NotFoundPage } from '../src/features/NotFoundPage';
import { PostCover } from '../src/features/blog/PostCover';
import { getFormationMedia, getGallery } from './gallery';
import { copySponsorPreviewAssets, getSponsorWall } from './sponsor-wall';
import { previewModes, PROTOTYPE_MODE } from './preview-modes';

const mode =
  previewModes.find((mode) => process.argv.includes(`--${mode}`)) ??
  'production';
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
  copySponsorPreviewAssets(sponsorWall, DIST_DIR);
  const team = getTeamPresentation(mode === PROTOTYPE_MODE);
  const demoPhotos = team.profiles.filter(
    ({ kind }) => kind === 'demonstrative'
  );
  if (demoPhotos.length > 0) {
    const destination = path.join(DIST_DIR, 'images', 'team-demo');
    fs.mkdirSync(destination, { recursive: true });
    for (const { portrait } of demoPhotos) {
      const filename = path.basename(portrait.src);
      fs.copyFileSync(
        path.join('src/assets/team-demo', filename),
        path.join(destination, filename)
      );
    }
  }
  const accessibleTemplate = template.replace(
    '</head>',
    '<noscript><style>.site-header__menu-button{display:none}</style></noscript>\n</head>'
  );
  const baseHtml = demo
    ? accessibleTemplate.replace(
        '</head>',
        '<meta name="robots" content="noindex, nofollow" />\n</head>'
      )
    : accessibleTemplate;
  const { pages: sitePages, links } = getSitePages({
    gallery,
    formation: getFormationMedia(mode),
    history: getHistoryPresentation(mode === PROTOTYPE_MODE),
    indicators: getIndicatorPresentation(mode === PROTOTYPE_MODE),
    sponsors: sponsorWall,
    team
  });
  const withLayout = (pathname: string, content: string) => {
    const navigation = { pathname, links };
    return `<div class="site-layout">${renderToStaticMarkup(createElement(Header, navigation))}${content}${renderToStaticMarkup(createElement(Footer, navigation))}</div>`;
  };
  const pages: PageMetadata[] = sitePages.map((page) => ({
    route: page.path,
    title: page.title,
    description: page.description,
    canonical: `${SITE_URL}${page.path}`,
    image: `${SITE_URL}${'cover' in page ? (page.cover?.src ?? '/images/hero/hero-champion.webp') : '/images/hero/hero-champion.webp'}`,
    imageAlt:
      'cover' in page
        ? (page.cover?.alt ??
          'Equipe da Aceffut comemorando conquista de troféu')
        : 'Equipe da Aceffut comemorando conquista de troféu',
    type: 'website',
    prerenderHtml: renderToStaticMarkup(page.content)
  }));

  // 2. Notícias Listing
  pages.push({
    route: '/noticias',
    title: 'Notícias e Atualizações | Aceffut',
    description:
      'Notícias e artigos sobre a Aceffut, formação esportiva e competições em Toledo.',
    canonical: `${SITE_URL}/noticias`,
    image: `${SITE_URL}/images/championships/campeao-equipe.webp`,
    imageAlt: 'Notícias e campeonatos da Aceffut',
    type: 'website',
    prerenderHtml: `
      <main id="main-content" tabindex="-1" class="pt-28 pb-20 px-4 max-w-6xl mx-auto w-full flex-1">
        <h1 class="text-3xl md:text-5xl font-black text-accent">Notícias da Aceffut</h1>
        <p class="mt-2 text-muted">Notícias sobre formação, atividades e competições da Aceffut.</p>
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

  // 3. Cada notícia individual pré-renderizada
  for (const post of publishedPosts) {
    const slug = post.frontmatter.slug;
    pages.push({
      route: `/noticias/${slug}`,
      title: `${post.frontmatter.title} | Aceffut`,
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
        <main id="main-content" tabindex="-1" class="pt-28 pb-20 px-4 max-w-4xl mx-auto w-full flex-1">
        <article>
          <nav aria-label="Breadcrumb" class="text-xs text-muted mb-6 flex gap-2">
            <a href="/" class="hover:underline">Início</a> &gt;
            <a href="/noticias" class="hover:underline">Notícias</a> &gt;
            <span class="text-foreground" aria-current="page">${escapeHtml(post.frontmatter.title)}</span>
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
          ${renderToStaticMarkup(createElement(PostCover, { src: post.frontmatter.cover, alt: post.frontmatter.coverAlt }))}
          <div class="article-content">
            ${post.htmlContent}
          </div>
        </article>
        </main>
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
  <meta property="og:site_name" content="Aceffut" />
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
      "name": "${escapeHtml(page.author || 'Aceffut')}",
      "url": "${SITE_URL}"
    },
    "publisher": {
      "@type": "Organization",
      "name": "Aceffut",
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
    "name": "Aceffut",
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
      () => `<div id="root">${withLayout(page.route, page.prerenderHtml)}</div>`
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
      '<title>Página não encontrada | Aceffut</title>'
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
      () =>
        `<div id="root">${withLayout('/404', renderToStaticMarkup(createElement(NotFoundPage)))}</div>`
    );
  fs.writeFileSync(path.join(DIST_DIR, '404.html'), notFoundHtml, 'utf-8');

  const sitemapPages = demo ? [] : pages;
  const sitemapEntries = sitemapPages.map(
    ({ canonical, modifiedAt }) =>
      `  <url><loc>${escapeHtml(canonical)}</loc>${modifiedAt ? `<lastmod>${escapeHtml(modifiedAt)}</lastmod>` : ''}</url>`
  );
  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemapEntries.join('\n')}
</urlset>
`;

  fs.writeFileSync(path.join(DIST_DIR, 'sitemap.xml'), sitemapXml, 'utf-8');
  console.log(
    `✓ Sitemap gerado em ${path.relative(process.cwd(), path.join(DIST_DIR, 'sitemap.xml'))} (${sitemapPages.length} URLs).`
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
