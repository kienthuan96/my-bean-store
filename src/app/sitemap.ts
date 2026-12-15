import { PRODUCTS } from './data/products';
import { ARTICLES } from './data/articles';
import { SITE_URL } from './data/site';

export default async function sitemap() {
  const productUrls = PRODUCTS.map((product) => ({
    url: `${SITE_URL}/products/${product.id}`,
    changeFrequency: 'weekly' as const,
    priority: 0.8,
  }));

  const articleUrls = ARTICLES.map((article) => ({
    url: `${SITE_URL}/kien-thuc/${article.slug}`,
    lastModified: article.updated ?? article.published,
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }));

  return [
    {
      url: SITE_URL,
        changeFrequency: 'daily' as const,
      priority: 1.0,
    },
    ...productUrls,
    {
      url: `${SITE_URL}/kien-thuc`,
      changeFrequency: 'weekly' as const,
      priority: 0.6,
    },
    ...articleUrls,
  ];
}