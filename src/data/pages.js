import { articles } from './articles';

const SITE = 'Satish Insights';
export const SITE_URL = 'https://insights.satishchandrakarki.com.np';

export const categories = {
  technology: 'Technology',
  money: 'Money',
  'life-growth': 'Life & Growth',
};

// Title, description and preview for every address. The build makes one HTML file per entry,
// so a new article in articles.js gets its own page automatically.
export const pages = {
  '/': { title: SITE, description: 'Simple ideas about tech, money, and life.' },
  ...Object.fromEntries(articles.map((article) => [`/article/${article.slug}`, {
    title: `${article.title} - ${SITE}`,
    shareTitle: article.title,
    description: article.excerpt,
    image: article.preview || article.image,
    imageAlt: article.title,
    type: 'article',
  }])),
  ...Object.fromEntries(Object.entries(categories).map(([id, name]) => [`/category/${id}`, {
    title: `${name} - ${SITE}`,
    description: `Explore our latest thoughts on ${name.toLowerCase()}.`,
  }])),
  '/privacy': { title: `Privacy Policy - ${SITE}`, description: `Privacy Policy for ${SITE}.` },
  '/terms': { title: `Terms of Service - ${SITE}`, description: `Terms of Service for ${SITE}.` },
  '/transcript': { title: `Video Transcript - ${SITE}`, description: 'Transcript of the concept video: The Concept of Leverage.' },
};

export const notFoundPage = { title: `Page Not Found - ${SITE}`, description: 'This page does not exist.', noindex: true };

export const getPage = (pathname) => pages[pathname.replace(/\/+$/, '') || '/'] || notFoundPage;
