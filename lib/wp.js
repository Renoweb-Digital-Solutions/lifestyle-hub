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

  const data = await fetchAPI(endpoint);
  return data || [];
}

/**
 * Fetch a single Research Article by its slug
 */
export async function getResearchArticleBySlug(slug) {
  const data = await fetchAPI(`/research-article?slug=${slug}&_embed`);
  return data && data.length > 0 ? data[0] : null;
}
