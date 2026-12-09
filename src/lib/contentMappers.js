export function mapBlogPost(row) {
  return {
    slug: row.slug,
    path: `/blog/${row.slug}`,
    canonicalUrl: row.canonical_url,
    title: row.title,
    excerpt: row.excerpt,
    seoTitle: row.seo_title,
    seoDescription: row.seo_description,
    image: row.image,
    thumbnail: row.thumbnail || row.image,
    authorId: row.author_id,
    author: row.author,
    category: row.category,
    publishedAt: row.published_at,
    viewsCount: row.views_count ?? 0,
    readingTime: row.reading_time,
    intro: row.intro,
    content: row.content,
    sections: row.sections || [],
  };
}

export function mapProject(row) {
  const badges = String(row.badge || row.type || "Site")
    .split(",")
    .map((badge) => badge.trim())
    .filter(Boolean);
  return {
    slug: row.slug,
    path: `/cases/${row.slug}`,
    title: row.title,
    badge: badges,
    clientName: row.client_name,
    projectYear: row.project_year,
    segment: row.segment,
    niche: row.niche || row.site_niche || row.segment || "",
    createdSystem: row.created_system,
    publishedAt: row.published_at,
    displayOrder: row.display_order ?? null,
    description: row.description,
    context: row.context,
    challenge: row.challenge,
    solution: row.solution,
    results: row.results,
    metaDescription: row.meta_description,
    seoTitle: row.seo_title || row.title,
    seoDescription: row.seo_description || row.meta_description || row.description,
    image: row.image,
    thumbnail: row.thumbnail || null,
    galleryImages: [row.image_2, row.image_3, row.image_4, row.image_5].filter(Boolean),
    alt: row.alt,
    externalUrl: row.external_url,
  };
}

export function getProjectBadges(project) {
  const badges = Array.isArray(project?.badge)
    ? project.badge
    : String(project?.badge || "").split(",");

  return badges.map((badge) => String(badge).trim()).filter(Boolean);
}
