const WP_API_URL = "https://backend.lifestylerenoweb.live/wp-json/wp/v2";

/**
 * Helper to fetch from WP REST API with default ISR revalidation
 */
export async function fetchAPI(endpoint, options = {}) {
  const defaultOptions = {
    next: { revalidate: 60 }, // ISR: Revalidate every 60 seconds
  };
  
  const res = await fetch(`${WP_API_URL}${endpoint}`, {
    ...defaultOptions,
    ...options,
  });

  if (!res.ok) {
    console.error(`Failed to fetch API: ${endpoint}`, res.statusText);
    return null;
  }

  return res.json();
}

/**
 * Helper to fetch media by IDs and map them to URLs
 */
async function attachMediaUrls(articles) {
  if (!articles || !Array.isArray(articles)) return articles;

  const mediaIds = new Set();
  
  // Collect all media IDs
  articles.forEach(article => {
    if (article.acf) {
      if (typeof article.acf.banner_image === 'number') mediaIds.add(article.acf.banner_image);
      if (typeof article.acf.author_image === 'number') mediaIds.add(article.acf.author_image);
    }
  });

  if (mediaIds.size > 0) {
    const idsString = Array.from(mediaIds).join(',');
    const mediaItems = await fetchAPI(`/media?include=${idsString}&per_page=100`);
    
    if (mediaItems && Array.isArray(mediaItems)) {
      const mediaMap = {};
      mediaItems.forEach(item => {
        mediaMap[item.id] = item.source_url;
      });

      // Replace IDs with URLs in the articles
      articles.forEach(article => {
        if (article.acf) {
          if (typeof article.acf.banner_image === 'number' && mediaMap[article.acf.banner_image]) {
            article.acf.banner_image = mediaMap[article.acf.banner_image];
          }
          if (typeof article.acf.author_image === 'number' && mediaMap[article.acf.author_image]) {
            article.acf.author_image = mediaMap[article.acf.author_image];
          }
        }
      });
    }
  }

  return articles;
}

/**
 * Fetch all Research Types taxonomy terms
 */
export async function getResearchTypes() {
  const data = await fetchAPI('/research-type?per_page=100');
  return data || [];
}

/**
 * Fetch all Research Categories taxonomy terms
 */
export async function getResearchCategories() {
  const data = await fetchAPI('/research-category?per_page=100');
  return data || [];
}

/**
 * Fetch all Research Articles, optionally filtered by a research-type slug or research-category slug
 */
export async function getResearchArticles(options = {}) {
  const { typeSlug, categorySlug } = options;
  let endpoint = '/research-article?_embed&per_page=100';
  
  if (typeSlug) {
    const types = await getResearchTypes();
    const typeObj = types.find(t => t.slug === typeSlug);
    if (typeObj) {
      endpoint += `&research-type=${typeObj.id}`;
    } else {
      return [];
    }
  }

  if (categorySlug) {
    const categories = await getResearchCategories();
    const catObj = categories.find(c => c.slug === categorySlug);
    if (catObj) {
      endpoint += `&research-category=${catObj.id}`;
    } else {
      return [];
    }
  }

  let data = await fetchAPI(endpoint);
  data = await attachMediaUrls(data);
  return data || [];
}

/**
 * Fetch a single Research Article by its slug
 */
export async function getResearchArticleBySlug(slug) {
  let data = await fetchAPI(`/research-article?slug=${slug}&_embed`);
  data = await attachMediaUrls(data);
  return data && data.length > 0 ? data[0] : null;
}
