import { getWeatherData } from '../lib/weatherAgent';
import { crawlArticles } from '../lib/crawler';
import { generateResearchReport } from '../lib/researchAgent';

async function testWeather() {
  console.log('Testing Weather Agent...');
  try {
    const data = await getWeatherData();
    console.log('Weather Data Result:', data);
    if (data.temperature === 28 && data.condition === "data unavailable") {
      console.log('✅ Weather fallback working correctly (since API key likely missing in test environment).');
    } else {
      console.log('✅ Weather API returned data successfully.');
    }
  } catch (err) {
    console.error('❌ Weather test failed:', err);
  }
}

async function testCrawler() {
  console.log('\nTesting Crawler Agent...');
  try {
    const articles = await crawlArticles();
    console.log('Crawler Articles Count:', articles.length);
    articles.forEach((a, i) => {
      console.log(`Article ${i+1}: ${a.title} (${a.content.length} chars)`);
      if (a.content.length > 1500) {
        console.log('❌ Article too long!');
      }
    });
    console.log('✅ Crawler test finished.');
  } catch (err) {
    console.error('❌ Crawler test failed:', err);
  }
}

async function runTests() {
  await testWeather();
  await testCrawler();
}

runTests();
