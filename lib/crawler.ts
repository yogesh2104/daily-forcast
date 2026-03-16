import axios from 'axios';
import * as cheerio from 'cheerio';

export interface Article {
  title: string;
  link: string;
  content: string;
}

const WEBSITES = [
  'https://agrifarming.in',
  'https://krishijagran.com',
  'https://freshplaza.com',
  'https://icar.org.in',
  'https://nhb.gov.in'
];

const MUSHROOM_KEYWORDS = [
  'mushroom farming',
  'oyster mushroom',
  'button mushroom',
  'spawn production',
  'substrate preparation',
  'fungus cultivation',
  'mushroom'
];

const REJECT_KEYWORDS = [
  'recipe',
  'cooking',
  'ghee roast',
  'dish',
  'restaurant',
  'delicious',
  'tasty'
];

const HEADERS = {
  'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)',
  'Accept-Language': 'en-US,en;q=0.9'
};

export const crawlArticles = async (): Promise<Article[]> => {
  const articles: Article[] = [];
  const processedUrls = new Set<string>();

  // Limit sources to 5
  for (const url of WEBSITES) {
    try {
      const response = await axios.get(url, { headers: HEADERS, timeout: 10000 });
      const $ = cheerio.load(response.data);
      
      const pageLinks: { title: string; link: string }[] = [];

      $('a').each((_, element) => {
        const title = $(element).text().trim().toLowerCase();
        const link = $(element).attr('href');

        if (title && link) {
          const isMushroom = MUSHROOM_KEYWORDS.some(k => title.includes(k.toLowerCase()));
          const isRecipe = REJECT_KEYWORDS.some(k => title.includes(k.toLowerCase()));

          if (isMushroom && !isRecipe) {
            const absoluteLink = link.startsWith('http') ? link : new URL(link, url).href;
            pageLinks.push({ title: $(element).text().trim(), link: absoluteLink });
          }
        }
      });

      // Sort and pick only 1 unique link per site to diversify
      for (const item of pageLinks.slice(0, 1)) {
        if (articles.length >= 5) break; // Limit total articles to 5
        if (processedUrls.has(item.link)) continue;

        try {
          const articleResponse = await axios.get(item.link, { headers: HEADERS, timeout: 10000 });
          const $article = cheerio.load(articleResponse.data);
          
          // Remove unwanted tags
          $article('script, style, nav, footer').remove();
          
          // Extract from specific tags
          let content = '';
          $article('p, h1, h2').each((_, el) => {
            content += $(el).text() + ' ';
          });

          // Limit content to 1500 characters
          content = content.replace(/\s+/g, ' ').trim().slice(0, 1500);
          
          if (content.length > 200) {
            articles.push({
              title: item.title,
              link: item.link,
              content: content
            });
            processedUrls.add(item.link);
          }
        } catch (err) {
          // Ignore failures silently as per requirement
        }
      }
      if (articles.length >= 5) break;
    } catch (error) {
      // Ignore failures silently as per requirement
    }
  }

  return articles;
};
