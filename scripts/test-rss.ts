import { fetchRSSArticles } from '../lib/rssAgent';

async function testRSS() {
  console.log('Testing RSS Agent...');
  try {
    const articles = await fetchRSSArticles();
    console.log('RSS Articles Count:', articles.length);
    articles.forEach((a, i) => {
      console.log(`\nArticle ${i+1}: ${a.title}`);
      console.log(`Link: ${a.link}`);
      console.log(`Content length: ${a.content.length} chars`);
      console.log(`Snippet: ${a.content.substring(0, 100)}...`);
      
      if (a.content.length > 1500) {
        console.log('❌ Article too long!');
      }
    });

    if (articles.length === 0) {
       console.log('⚠️ No articles found. This could be due to feed unavailability or strict keywords.');
    } else {
       console.log('\n✅ RSS test finished successfully.');
    }
  } catch (err) {
    console.error('❌ RSS test failed:', err);
  }
}

testRSS();
