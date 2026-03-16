import RSSParser from 'rss-parser';

export interface Article {
  title: string;
  link: string;
  content: string;
}

const parser = new RSSParser();

const FEEDS = [
  'https://agrifarming.in/feed',
  'https://news.google.com/rss/search?q=mushroom+farming'
];

const MUSHROOM_KEYWORDS = [
  'mushroom farming',
  'oyster mushroom',
  'button mushroom',
  'spawn production',
  'substrate'
];

const REJECT_KEYWORDS = [
  'recipe',
  'cooking',
  'restaurant',
  'ghee roast',
  'dish'
];

export const fetchRSSArticles = async (): Promise<Article[]> => {
  const articles: Article[] = [];
  
  for (const url of FEEDS) {
    try {
      const feed = await parser.parseURL(url);
      
      for (const item of feed.items) {
        if (articles.length >= 5) break;

        const title = (item.title || '').toLowerCase();
        const contentSnippet = (item.contentSnippet || item.content || '').toLowerCase();
        const fullText = `${title} ${contentSnippet}`;

        const isMushroom = MUSHROOM_KEYWORDS.some(k => fullText.includes(k));
        const isRecipe = REJECT_KEYWORDS.some(k => fullText.includes(k));

        if (isMushroom && !isRecipe) {
          articles.push({
            title: item.title || 'Untitled Article',
            link: item.link || '',
            content: (item.contentSnippet || item.content || '').slice(0, 1500)
          });
        }
      }
      
      if (articles.length >= 5) break;
    } catch (error) {
      console.error(`Error fetching RSS feed from ${url}:`, (error as any).message);
    }
  }

  return articles;
};
