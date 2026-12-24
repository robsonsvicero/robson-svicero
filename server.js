import express from "express";
import { readFile } from "node:fs/promises";
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { exec } from "node:child_process";
import { promisify } from "node:util";
import { fileURLToPath } from "node:url";
import { createClient } from "@supabase/supabase-js";
import { criarHandlerBinhoDemo } from "./binhoDemoAi.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const distPath = path.join(__dirname, "dist");
const publicPath = path.join(__dirname, "public");
const indexHtmlPath = path.join(distPath, "index.html");
const app = express();
const port = Number(process.env.PORT) || 8080;
const rebuildSecret = process.env.HOSTINGER_REBUILD_SECRET || "";
const execAsync = promisify(exec);
const knownRoutes = new Set([
  "/",
  "/criacao-de-sites",
  "/criacao-de-sites-sao-paulo",
  "/planos",
  "/precos",
  "/servicos",
  "/servicos/ux-design",
  "/servicos/landing-page",
  "/servicos/seo",
  "/servicos/redesign",
  "/servicos/identidade-visual",
  "/cases",
  "/blog",
  "/sobre",
  "/contato",
  "/diagnostico-claro",
  "/metodo-claro",
  "/agendamentos",
  "/agendamento",
  "/obrigado",
  "/cartao",
  "/privacidade",
  "/faq",
  "/exclusao-dados",
  "/admin/login",
  "/admin",
]);

function loadDotEnvFiles() {
  for (const fileName of [".env", ".env.local"]) {
    try {
      const content = readFileSync(path.join(__dirname, fileName), "utf-8");

      for (const rawLine of content.split(/\r?\n/)) {
        const line = rawLine.trim();
        if (!line || line.startsWith("#")) continue;

        const separatorIndex = line.indexOf("=");
        if (separatorIndex === -1) continue;

        const key = line.slice(0, separatorIndex).trim();
        if (key in process.env) continue;

        let value = line.slice(separatorIndex + 1).trim();
        if (
          (value.startsWith('"') && value.endsWith('"')) ||
          (value.startsWith("'") && value.endsWith("'"))
        ) {
          value = value.slice(1, -1);
        }

        process.env[key] = value;
      }
    } catch {
      // Os arquivos .env são opcionais; o servidor também aceita variáveis do ambiente.
    }
  }
}

loadDotEnvFiles();

const supabaseUrl = process.env.VITE_SUPABASE_URL;
const supabaseAnonKey = process.env.VITE_SUPABASE_ANON_KEY;
const rawSiteUrl = (process.env.VITE_SITE_URL || "").trim().replace(/\/+$/, "");
const siteUrl = rawSiteUrl.startsWith("http") ? rawSiteUrl : "https://robsonsvicero.com.br";
const supabase =
  supabaseUrl && supabaseAnonKey
    ? createClient(supabaseUrl, supabaseAnonKey)
    : null;

function escapeHtml(value) {
  return String(value || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function absoluteUrl(value) {
  if (!value) return `${siteUrl}/assets/images/og-image.webp`;

  try {
    return new URL(value, `${siteUrl}/`).href;
  } catch {
    return `${siteUrl}/assets/images/og-image.webp`;
  }
}

function createArticleHtml(indexHtml, post) {
  const title = escapeHtml(post.seo_title || post.title || "Artigo | Robson Svicero");
  const description = escapeHtml(
    post.seo_description || post.excerpt || "Artigo publicado por Robson Svicero.",
  );
  const image = escapeHtml(absoluteUrl(post.image || post.thumbnail));
  const url = escapeHtml(post.canonical_url || `${siteUrl}/blog/${post.slug}`);

  let html = indexHtml
    .replace(/<title>.*?<\/title>/is, `<title>${title}</title>`)
    .replace(
      /<meta\s+(?:name|property)=["'](?:description|og:[^"']+|twitter:[^"']+)["'][^>]*>\s*/gi,
      "",
    )
    .replace(/<link\s+rel=["']canonical["'][^>]*>\s*/gi, "");

  const metaTags = `
  <meta name="description" content="${description}" />
  <link rel="canonical" href="${url}" />
  <meta property="og:type" content="article" />
  <meta property="og:url" content="${url}" />
  <meta property="og:title" content="${title}" />
  <meta property="og:description" content="${description}" />
  <meta property="og:image" content="${image}" />
  <meta property="og:image:secure_url" content="${image}" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta property="og:image:alt" content="${title}" />
  <meta property="og:site_name" content="Robson Svicero" />
  <meta property="og:locale" content="pt_BR" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${title}" />
  <meta name="twitter:description" content="${description}" />
  <meta name="twitter:image" content="${image}" />
  <meta name="twitter:image:alt" content="${title}" />`;

  return html.replace("</head>", `${metaTags}\n</head>`);
}

app.disable("x-powered-by");
// Atrás do proxy da Hostinger: req.ip precisa refletir o visitante para
// o limite por IP da demonstração do Binho funcionar.
app.set("trust proxy", 1);
app.use(express.json({ limit: "2kb" }));

app.post("/api/rebuild", async (req, res) => {
  const providedSecret = String(req.headers["x-rebuild-secret"] || "");

  if (!rebuildSecret) {
    return res.status(503).json({
      ok: false,
      message: "HOSTINGER_REBUILD_SECRET não configurado.",
    });
  }

  if (providedSecret !== rebuildSecret) {
    return res.status(401).json({
      ok: false,
      message: "Não autorizado.",
    });
  }

  try {
    const { stdout, stderr } = await execAsync("npm run build", {
      cwd: __dirname,
      env: { ...process.env, FORCE_COLOR: "0" },
      timeout: 300000,
    });

    return res.status(200).json({
      ok: true,
      message: "Rebuild executado com sucesso.",
      output: stdout || stderr || "Sem saída.",
    });
  } catch (error) {
    return res.status(500).json({
      ok: false,
      message: error.stderr || error.message || "Falha ao realizar rebuild.",
    });
  }
});

// IA de texto livre da demonstração do Binho: a janela resolve o roteiro
// no navegador e só a pergunta livre chega aqui. Sem GROQ_API_KEY no
// ambiente, a rota responde indisponível e a janela segue só com regras.
app.post(
  "/api/binho-demo",
  criarHandlerBinhoDemo({ env: process.env, siteUrl }),
);

// Link curto (/r/artigo) resolvido no servidor: o crawler do WhatsApp não
// executa JavaScript, então o redirect no navegador entregava a prévia
// genérica da home. Aqui a resposta já nasce com o OG do artigo de destino
// e um meta refresh leva a pessoa para ele.
app.get("/r/:slug", async (req, res, next) => {
  if (!supabase) return next();

  try {
    const { data, error } = await supabase.rpc("resolve_short_link", {
      p_slug: req.params.slug,
    });
    if (error) throw error;

    const destination = Array.isArray(data)
      ? data[0]?.destination_url
      : data?.destination_url;
    if (!destination) return next();

    const destinationUrl = new URL(destination, `${siteUrl}/`);
    const blogMatch = destinationUrl.pathname.match(/^\/blog\/([^/]+)\/?$/);
    const indexHtml = await readFile(indexHtmlPath, "utf-8");
    const refreshTag = `\n  <meta http-equiv="refresh" content="0; url=${escapeHtml(destinationUrl.href)}" />`;

    res.set("Cache-Control", "no-store");

    if (blogMatch) {
      const { data: post } = await supabase
        .from("blog_posts")
        .select("slug, title, excerpt, seo_title, seo_description, image, thumbnail, canonical_url")
        .eq("slug", decodeURIComponent(blogMatch[1]))
        .maybeSingle();

      if (post) {
        const html = createArticleHtml(indexHtml, post).replace(
          "</head>",
          `${refreshTag}\n</head>`,
        );
        return res.type("html").send(html);
      }
    }

    return res
      .type("html")
      .send(indexHtml.replace("</head>", `${refreshTag}\n</head>`));
  } catch (error) {
    console.error(`[short-link] Falha ao resolver ${req.params.slug}:`, error.message);
    return next();
  }
});

// Entrega metadados atuais do Supabase para crawlers de compartilhamento,
// sem depender de regenerar os HTMLs estáticos a cada novo artigo.
app.get("/blog/:slug", async (req, res, next) => {
  if (!supabase) return next();

  try {
    const { data: post, error } = await supabase
      .from("blog_posts")
      .select("slug, title, excerpt, seo_title, seo_description, image, thumbnail, canonical_url")
      .eq("slug", req.params.slug)
      .maybeSingle();

    if (error) throw error;
    if (!post) {
      res.set("Cache-Control", "no-store");
      return res.status(404).sendFile(indexHtmlPath);
    }

    const indexHtml = await readFile(indexHtmlPath, "utf-8");
    res.set("Cache-Control", "no-store");
    return res.type("html").send(createArticleHtml(indexHtml, post));
  } catch (error) {
    console.error(`[blog-meta] Falha ao gerar HTML para ${req.params.slug}:`, error.message);
    res.set("Cache-Control", "no-store");
    return res.sendFile(indexHtmlPath);
  }
});

app.get("/", (req, res, next) => {
  res.set(
    "Link",
    '<https://robsonsvicero.com.br/llms.txt>; rel="alternate"; type="text/plain"; title="LLMs", <https://robsonsvicero.com.br/index.md>; rel="alternate"; type="text/markdown"',
  );

  if (String(req.headers.accept || "").includes("text/markdown")) {
    return res.type("text/markdown").sendFile(path.join(publicPath, "index.md"));
  }

  return next();
});

app.get("/llms.txt", (_req, res) => {
  res.type("text/plain; charset=utf-8").sendFile(path.join(publicPath, "llms.txt"));
});

app.get("/.well-known/mcp/server-card.json", (_req, res) => {
  res.type("application/json").sendFile(
    path.join(publicPath, ".well-known", "mcp", "server-card.json"),
    { dotfiles: "allow" },
  );
});

app.get("/health", (_req, res) => {
  res.status(200).json({ ok: true, status: "healthy" });
});

// URLs legadas que o Search Console ainda conhece como 404 ou duplicadas
// (leitura de 17/12/2026) apontam para a rota atual equivalente.
const legacyRedirects = new Map([
  ["/exclusao-de-dados", "/exclusao-dados"],
  ["/servicos/ui-ux-design", "/criacao-de-sites"],
  ["/servicos/ux-ui-design", "/criacao-de-sites"],
  ["/servicos/landing-pages", "/servicos/landing-page"],
  ["/criacao-de-sites/para-medicos", "/criacao-de-sites"],
  [
    "/cases/powerbrain-projeto-de-identidade-visual-website",
    "/cases/powerbrain-site-institucional",
  ],
  ["/cases/powerbrain", "/cases/powerbrain-site-institucional"],
  ["/cases/case-reposicionar", "/cases/case-reposicionar-clinica-odontologica"],
  // Case da marca aposentada Svicero Studio (decisão de 17/12/2026):
  // sai da vitrine e do sitemap, URL conhecida aponta para a listagem.
  ["/cases/svicero-studio", "/cases"],
]);

// Em produção (17/12/2026) o header Location dos redirects do Node chega
// vazio ao visitante, embora o corpo traga o destino certo: algo entre o
// Node e o CDN da Hostinger apaga o header. O corpo HTML com meta refresh
// e link canônico garante que navegador e buscador completem o caminho
// mesmo se o Location for apagado de novo.
function sendPermanentRedirect(res, destinationUrl) {
  const safeUrl = escapeHtml(destinationUrl);
  res
    .status(301)
    .set("Location", destinationUrl)
    .type("html")
    .send(
      `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8" />` +
        `<title>Redirecionando…</title>` +
        `<link rel="canonical" href="${safeUrl}" />` +
        `<meta http-equiv="refresh" content="0; url=${safeUrl}" />` +
        `</head><body><p>Esta página mudou para <a href="${safeUrl}">${safeUrl}</a>.</p></body></html>`,
    );
}

app.use((req, res, next) => {
  if (req.method !== "GET" && req.method !== "HEAD") return next();

  const normalizedPath = req.path.replace(/\/+$/, "") || "/";
  const destination = legacyRedirects.get(normalizedPath);
  if (destination) {
    const queryIndex = req.originalUrl.indexOf("?");
    const query = queryIndex >= 0 ? req.originalUrl.slice(queryIndex) : "";
    return sendPermanentRedirect(res, `${siteUrl}${destination}${query}`);
  }

  // Formato canônico sem barra final, igual ao sitemap e às canônicas:
  // /sobre/ redireciona para /sobre em vez de servir o mesmo HTML em
  // duas URLs. Arquivos com extensão e a raiz ficam fora da regra.
  if (
    req.path !== "/" &&
    req.path.endsWith("/") &&
    !/\.[a-zA-Z0-9]+\/$/.test(req.path)
  ) {
    const queryIndex = req.originalUrl.indexOf("?");
    const query = queryIndex >= 0 ? req.originalUrl.slice(queryIndex) : "";
    return sendPermanentRedirect(res, `${siteUrl}${normalizedPath}${query}`);
  }

  return next();
});

// Páginas pré-renderizadas sem barra final: o express.static redireciona
// diretórios com um 301 cujo corpo é só "Redirecting to /sobre/" — em
// produção esse redirecionamento fica travado nessa tela em branco em vez
// de completar (aconteceu com /blog e com /sobre). Servir o index.html
// pré-renderizado diretamente evita o redirecionamento e preserva o HTML
// com meta/OG de cada página; se o arquivo não existir, a requisição segue
// para o express.static e para o fallback da SPA. Não usar `redirect: false`
// no express.static: nesse caso a requisição cairia na SPA e perderia o
// HTML pré-renderizado.
app.use((req, res, next) => {
  if (req.method !== "GET" && req.method !== "HEAD") return next();

  const pathname = req.path;
  if (pathname === "/" || pathname.endsWith("/")) return next();
  if (/\.[a-zA-Z0-9]+$/.test(pathname)) return next();

  const candidate = path.resolve(distPath, `.${pathname}`, "index.html");
  if (!candidate.startsWith(distPath + path.sep)) return next();
  if (!existsSync(candidate)) return next();

  return res.sendFile(candidate);
});

app.use(
  express.static(distPath, {
    index: "index.html",
    maxAge: "1h",
    etag: true,
    lastModified: true,
    dotfiles: "allow",
  }),
);

app.get("/{*splat}", (req, res) => {
  const pathname = req.path.replace(/\/+$/, "") || "/";
  const isKnownDynamicCase = pathname.startsWith("/cases/");
  const isKnownDynamicBlog = pathname.startsWith("/blog/");

  if (
    knownRoutes.has(pathname) ||
    isKnownDynamicCase ||
    pathname === "/r/" ||
    pathname.startsWith("/r/")
  ) {
    res.sendFile(path.join(distPath, "index.html"));
    return;
  }

  if (isKnownDynamicBlog && supabase) {
    res.sendFile(path.join(distPath, "index.html"));
    return;
  }

  res.status(404).sendFile(path.join(distPath, "index.html"));
});

app.listen(port, "0.0.0.0", () => {
  console.log(`Servidor de produção rodando em http://0.0.0.0:${port}`);
});
