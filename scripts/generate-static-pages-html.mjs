import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";

const PROJECT_ROOT = process.cwd();
const DIST_PATH = path.join(PROJECT_ROOT, "dist");
const INDEX_HTML_PATH = path.join(DIST_PATH, "index.html");
const HOME_SCHEMA_PATH = path.join(PROJECT_ROOT, "src", "data", "home-schema.jsonld");

// Título e descrição de cada rota no HTML inicial, iguais aos do
// componente SEO da página. Sem isso, o HTML pré-renderizado herdava o
// título da home e o Google via titles duplicados nas rotas
// institucionais (leitura do Search Console em 17/12/2026).
const CANONICAL_ROUTES = [
  {
    path: "/",
    title: "Robson Svicero | Sites e Automações Inteligentes",
    description:
      "Criação de sites profissionais e automações inteligentes para pequenos negócios. Soluções digitais pensadas para melhorar sua presença e seu atendimento.",
  },
  {
    path: "/criacao-de-sites",
    title: "Criação de Sites Profissionais | Robson Svicero",
    description:
      "Criação de sites profissionais para pequenos negócios. Sites institucionais com blog, One Page e Landing Pages planejados para apresentar sua empresa.",
  },
  {
    path: "/criacao-de-sites-sao-paulo",
    title: "Criação de Sites em São Paulo | Robson Svicero",
    description:
      "Criação de sites profissionais em São Paulo para pequenos negócios. Sites institucionais com blog, One Page e Landing Pages planejados para apresentar sua empresa e gerar oportunidades.",
  },
  {
    path: "/servicos/landing-page",
    title: "Criação de Landing Page | Robson Svicero",
    description:
      "Criação de landing pages para campanhas, serviços e ofertas específicas. Páginas planejadas para apresentar sua proposta e facilitar o contato.",
  },
  {
    path: "/servicos/redesign",
    title: "Redesign de Sites Profissionais | Robson Svicero",
    description:
      "Redesign de sites para empresas que precisam atualizar sua presença digital, melhorar a experiência dos visitantes e facilitar o contato.",
  },
  {
    path: "/servicos/automacao-ia",
    title: "Automação com IA para WhatsApp | Robson Svicero",
    description:
      "Automação inteligente para WhatsApp: responda dúvidas, qualifique contatos e organize o atendimento da sua empresa com apoio da inteligência artificial.",
  },
  {
    path: "/cases",
    title: "Projetos de Criação de Sites em São Paulo",
    description:
      "Projetos de sites profissionais em São Paulo que mostram como estratégia, experiência e conteúdo ajudam pequenos negócios a apresentar melhor a empresa.",
  },
  {
    path: "/sobre",
    title: "Sobre Robson Svicero | Sites e Automações",
    description:
      "Conheça Robson Svicero, sua trajetória em design e desenvolvimento digital e a abordagem por trás de sites profissionais e automações inteligentes.",
  },
  {
    path: "/contato",
    title: "Contato | Robson Svicero",
    description:
      "Fale com Robson Svicero sobre sites profissionais e automações inteligentes para o seu negócio. Atendimento direto pelo WhatsApp ou pelo formulário.",
  },
  {
    path: "/cartao",
    title: "Cartão digital | Robson Svicero",
    description: "Cartão digital de Robson Svicero com links para WhatsApp, site e Instagram.",
    // Cartão de visitas digital: acessado por link compartilhado, fora
    // do índice, igual ao robots que o componente já declara.
    robots: "noindex, follow",
  },
  {
    path: "/privacidade",
    title: "Politica de Privacidade | Robson Svicero",
    description: "Politica de Privacidade, uso de cookies e informacoes sobre LGPD no site de Robson Svicero.",
  },
  {
    path: "/faq",
    title: "Dúvidas frequentes sobre Criação de Sites",
    description:
      "Tire suas dúvidas sobre valores, prazos, processo, SEO, responsividade, painel administrativo e criação de sites profissionais.",
  },
];

const APP_INTERNAL_ROUTES = [
  {
    path: "/planos",
    title: "Planos de Criação de Sites em São Paulo | Robson Svicero",
    robots: "noindex, nofollow",
  },
  {
    path: "/admin",
    title: "Painel Administrativo | Robson Svicero",
    robots: "noindex, nofollow",
  },
  {
    path: "/admin/login",
    title: "Login Administrativo | Robson Svicero",
    robots: "noindex, nofollow",
  },
  {
    path: "/exclusao-dados",
    title: "Instruções para Exclusão de Dados | Robson Svicero",
    robots: "noindex, nofollow",
  },
];

function normalizePathname(pathname) {
  if (!pathname || pathname === "/") return "/";
  const withLeadingSlash = pathname.startsWith("/") ? pathname : `/${pathname}`;
  return withLeadingSlash.replace(/\/+$/, "");
}

function toAbsoluteUrl(pathname, siteUrl) {
  const safePath = normalizePathname(pathname);
  return safePath === "/" ? siteUrl : `${siteUrl}${safePath}`;
}

function setCanonicalAndOgUrl(html, canonicalUrl) {
  let next = html;

  if (/<link\s+rel=["']canonical["'][^>]*>/i.test(next)) {
    next = next.replace(/<link\s+rel=["']canonical["'][^>]*>/i, `<link rel="canonical" href="${canonicalUrl}" />`);
  } else {
    next = next.replace("</head>", `  <link rel="canonical" href="${canonicalUrl}" />\n</head>`);
  }

  if (/<meta\s+property=["']og:url["'][^>]*>/i.test(next)) {
    next = next.replace(/<meta\s+property=["']og:url["'][^>]*>/i, `<meta property="og:url" content="${canonicalUrl}" />`);
  } else {
    next = next.replace("</head>", `  <meta property="og:url" content="${canonicalUrl}" />\n</head>`);
  }

  return next;
}

function escapeHtmlAttribute(value) {
  return String(value || "")
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function setTitleAndDescription(html, { title, description }) {
  let next = html;
  const safeTitle = escapeHtmlAttribute(title);
  const safeDescription = escapeHtmlAttribute(description);

  if (title) {
    next = next.replace(/<title>[\s\S]*?<\/title>/i, `<title>${safeTitle}</title>`);
    next = next.replace(
      /<meta\s+property=["']og:title["'][^>]*>/i,
      `<meta property="og:title" content="${safeTitle}" />`,
    );
    next = next.replace(
      /<meta\s+name=["']twitter:title["'][^>]*>/i,
      `<meta name="twitter:title" content="${safeTitle}" />`,
    );
  }

  if (description) {
    next = next.replace(
      /<meta\s+name=["']description["'][^>]*>/i,
      `<meta name="description" content="${safeDescription}" />`,
    );
    next = next.replace(
      /<meta\s+property=["']og:description["'][^>]*>/i,
      `<meta property="og:description" content="${safeDescription}" />`,
    );
    next = next.replace(
      /<meta\s+name=["']twitter:description["'][^>]*>/i,
      `<meta name="twitter:description" content="${safeDescription}" />`,
    );
  }

  return next;
}

function setHomeStructuredData(html, structuredData) {
  const script = `<script id="home-structured-data" type="application/ld+json">${JSON.stringify(structuredData).replace(/</g, "\\u003c")}</script>`;
  return html.replace("</head>", `  ${script}\n</head>`);
}

async function loadSnapshotProjects() {
  try {
    const snapshotUrl = `${pathToFileURL(path.join(PROJECT_ROOT, "src", "data", "contentSnapshots.js")).href}?v=${Date.now()}`;
    const mod = await import(snapshotUrl);
    return mod.contentSnapshots?.projects || [];
  } catch {
    return [];
  }
}

// O sitemap é gerado antes deste script no build e lista todos os cases
// publicados no Supabase. Usar as URLs dele evita que um case novo no
// sitemap fique sem HTML pré-renderizado e sirva a home com canônica da
// home, como acontecia com três cases na leitura de 17/12/2026.
async function loadSitemapCasePaths() {
  try {
    const sitemap = await readFile(path.join(PROJECT_ROOT, "public", "sitemap.xml"), "utf-8");
    const paths = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/gi)]
      .map((match) => {
        try {
          return normalizePathname(new URL(match[1]).pathname);
        } catch {
          return "";
        }
      })
      .filter((pathname) => pathname.startsWith("/cases/") && pathname !== "/cases");
    return [...new Set(paths)];
  } catch {
    return [];
  }
}

function humanizeSlug(slug) {
  return String(slug || "")
    .split("-")
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

function buildCaseRoutes(snapshotProjects, sitemapCasePaths) {
  const byPath = new Map();

  for (const project of snapshotProjects) {
    if (project.slug === "svicero-studio") continue; // marca aposentada
    const pathname = normalizePathname(project.path || `/cases/${project.slug || ""}`);
    if (!pathname.startsWith("/cases/") || pathname === "/cases") continue;
    byPath.set(pathname, {
      path: pathname,
      title: project.seoTitle || `${project.title || humanizeSlug(project.slug)} | Robson Svicero`,
      description:
        project.seoDescription ||
        project.metaDescription ||
        project.description ||
        "Projeto de site profissional conduzido por Robson Svicero.",
    });
  }

  for (const pathname of sitemapCasePaths) {
    if (pathname === "/cases/svicero-studio") continue; // marca aposentada
    if (byPath.has(pathname)) continue;
    const slug = pathname.replace("/cases/", "");
    byPath.set(pathname, {
      path: pathname,
      title: `${humanizeSlug(slug)} | Robson Svicero`,
      description: "Projeto de site profissional conduzido por Robson Svicero.",
    });
  }

  return [...byPath.values()];
}

async function writeRouteHtml(indexHtml, route, siteUrl) {
  const pathname = normalizePathname(route.path);
  const canonicalUrl = toAbsoluteUrl(pathname, siteUrl);
  let routeHtml = setCanonicalAndOgUrl(indexHtml, canonicalUrl);
  routeHtml = setTitleAndDescription(routeHtml, route);
  if (route.robots) {
    if (/<meta\s+name=["']robots["'][^>]*>/i.test(routeHtml)) {
      routeHtml = routeHtml.replace(/<meta\s+name=["']robots["'][^>]*>/i, `<meta name="robots" content="${route.robots}" />`);
    } else {
      routeHtml = routeHtml.replace("</head>", `  <meta name="robots" content="${route.robots}" />\n</head>`);
    }
  }
  if (pathname === "/") {
    const homeSchema = JSON.parse(await readFile(HOME_SCHEMA_PATH, "utf-8"));
    routeHtml = setHomeStructuredData(routeHtml, homeSchema);
  }

  if (pathname === "/") {
    await writeFile(INDEX_HTML_PATH, routeHtml, "utf-8");
    return;
  }

  const outputDir = path.join(DIST_PATH, pathname.replace(/^\//, ""));
  const outputPath = path.join(outputDir, "index.html");

  await mkdir(outputDir, { recursive: true });
  await writeFile(outputPath, routeHtml, "utf-8");
}

async function writeAppRouteHtml(indexHtml, routeConfig, siteUrl) {
  const { path: routePath, title, robots } = routeConfig;
  const canonicalUrl = toAbsoluteUrl(routePath, siteUrl);
  let routeHtml = setCanonicalAndOgUrl(indexHtml, canonicalUrl);

  if (title) {
    routeHtml = routeHtml.replace(/<title>[\s\S]*?<\/title>/i, `<title>${title}</title>`);
    routeHtml = routeHtml.replace(/<meta\s+property=["']og:title["'][^>]*>/i, `<meta property="og:title" content="${title}" />`);
  }

  if (robots) {
    if (/<meta\s+name=["']robots["'][^>]*>/i.test(routeHtml)) {
      routeHtml = routeHtml.replace(/<meta\s+name=["']robots["'][^>]*>/i, `<meta name="robots" content="${robots}" />`);
    } else {
      routeHtml = routeHtml.replace("</head>", `  <meta name="robots" content="${robots}" />\n</head>`);
    }
  }

  // Substitui o fallback da home pelo placeholder limpo de carregamento da aplicação
  routeHtml = routeHtml.replace(
    /<div id="root">[\s\S]*?<\/div>\s*<\/body>/i,
    '<div id="root">\n    <main style="min-height:70vh;display:flex;align-items:center;justify-content:center;color:#8FB2EC;"><p>Carregando...</p></main>\n  </div>\n</body>'
  );

  const outputDir = path.join(DIST_PATH, routePath.replace(/^\//, ""));
  const outputPath = path.join(outputDir, "index.html");

  await mkdir(outputDir, { recursive: true });
  await writeFile(outputPath, routeHtml, "utf-8");
}

async function write404Html(indexHtml, siteUrl) {
  const canonicalUrl = toAbsoluteUrl("/404", siteUrl);
  let html404 = setCanonicalAndOgUrl(indexHtml, canonicalUrl);

  const title = "Página não encontrada | Robson Svicero";
  const description = "O endereço acessado não existe ou foi movido.";

  html404 = html404.replace(/<title>[\s\S]*?<\/title>/i, `<title>${title}</title>`);
  html404 = html404.replace(/<meta\s+property=["']og:title["'][^>]*>/i, `<meta property="og:title" content="${title}" />`);
  html404 = html404.replace(/<meta\s+name=["']description["'][^>]*>/i, `<meta name="description" content="${description}" />`);
  html404 = html404.replace(/<meta\s+property=["']og:description["'][^>]*>/i, `<meta property="og:description" content="${description}" />`);

  if (/<meta\s+name=["']robots["'][^>]*>/i.test(html404)) {
    html404 = html404.replace(/<meta\s+name=["']robots["'][^>]*>/i, '<meta name="robots" content="noindex, follow" />');
  } else {
    html404 = html404.replace("</head>", '  <meta name="robots" content="noindex, follow" />\n</head>');
  }

  const fallback404 = `<div id="root">
    <main id="inicio" class="section">
      <div class="container stack" style="gap: var(--space-6, 1.5rem); max-width: 760px; text-align: center; margin: 0 auto; padding: 5rem 1rem;">
        <p class="eyebrow" style="color: var(--accent-300, #8FB2EC); font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em;">404</p>
        <h1 style="color: #fff; font-size: 2.5rem; margin: 0.5rem 0;">Página não encontrada</h1>
        <p class="lead" style="color: var(--dark-100, #E7EAEE); font-size: 1.125rem; margin-bottom: 2rem;">O endereço acessado não existe ou foi movido.</p>
        <div class="hero-cta" style="display: flex; gap: 1rem; justify-content: center; flex-wrap: wrap;">
          <a href="/" class="btn btn--primary" style="display: inline-block; padding: 0.75rem 1.5rem; background: var(--accent-600, #0052CC); color: #fff; text-decoration: none; border-radius: 8px; font-weight: 600;">Voltar para home</a>
          <a href="/#contato" class="btn btn--secondary" style="display: inline-block; padding: 0.75rem 1.5rem; background: transparent; border: 1px solid var(--accent-500, #3D6FD0); color: #fff; text-decoration: none; border-radius: 8px; font-weight: 600;">Falar sobre um projeto</a>
        </div>
      </div>
    </main>
  </div>
</body>`;

  html404 = html404.replace(/<div id="root">[\s\S]*?<\/div>\s*<\/body>/i, fallback404);

  // Escreve dist/404.html (usado pelo Apache/LiteSpeed ErrorDocument e RewriteRule)
  const dist404HtmlPath = path.join(DIST_PATH, "404.html");
  await writeFile(dist404HtmlPath, html404, "utf-8");

  // Escreve dist/404/index.html (para caso a URL /404 seja acessada diretamente)
  const dir404 = path.join(DIST_PATH, "404");
  await mkdir(dir404, { recursive: true });
  await writeFile(path.join(dir404, "index.html"), html404, "utf-8");
}

async function run() {
  const siteUrl = (process.env.VITE_SITE_URL || "https://robsonsvicero.com.br").replace(/\/$/, "");

  let indexHtml = "";
  try {
    indexHtml = await readFile(INDEX_HTML_PATH, "utf-8");
  } catch {
    console.warn("[static-html] Nao foi possivel ler dist/index.html. Rode este script apos o vite build.");
    return;
  }

  const [snapshotProjects, sitemapCasePaths] = await Promise.all([
    loadSnapshotProjects(),
    loadSitemapCasePaths(),
  ]);
  const caseRoutes = buildCaseRoutes(snapshotProjects, sitemapCasePaths);
  const allRoutes = [...CANONICAL_ROUTES, ...caseRoutes];

  for (const route of allRoutes) {
    await writeRouteHtml(indexHtml, route, siteUrl);
  }

  for (const appRoute of APP_INTERNAL_ROUTES) {
    await writeAppRouteHtml(indexHtml, appRoute, siteUrl);
  }

  await write404Html(indexHtml, siteUrl);

  console.log(
    `[static-html] Gerado: ${allRoutes.length} rotas canonicas, ${APP_INTERNAL_ROUTES.length} rotas de app (incluindo admin) e pagina 404 estilizada.`
  );
}

run().catch((error) => {
  console.warn(`[static-html] ${error.message}`);
});
