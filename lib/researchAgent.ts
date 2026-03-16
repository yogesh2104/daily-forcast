import { GoogleGenAI } from "@google/genai";
import { WeatherData } from "./weatherAgent";
import { MandiPrice } from "./mandiAgent";
import { Article } from "./rssAgent";

const currentAi = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

const SYSTEM_PROMPT = `
You are an expert mushroom farming advisor for Prayagraj, Uttar Pradesh, India.
You receive weather data, mandi market prices, and the latest mushroom research articles.
Generate a concise, farmer-friendly intelligence report.

Your report MUST contain exactly these sections in order:
# Weather Impact
# Mushroom Market Prices
# Research Updates
# Farming Advice
# Contamination Risk

Rules:
- Maximum length: 200–250 words.
- Language must be simple and practical for farmers.
- Always warn about contamination or mold risks when humidity is high.
- Use bullet points for advice items.
`;

export const generateResearchReport = async (
  weather: WeatherData,
  prices: MandiPrice[],
  articles: Article[],
): Promise<string> => {
  const articlesSummary =
    articles.length > 0
      ? articles
          .map((a, i) => `${i + 1}. ${a.title}\n   ${a.content}`)
          .join("\n")
      : "No new mushroom research articles found today.";

  const pricesSummary =
    prices.length > 0
      ? prices.map((p) => `${p.name}: ${p.price} (${p.market})`).join(", ")
      : "Price data unavailable";

  const dataPrompt = `
Generate a daily mushroom farming intelligence report for Prayagraj, Uttar Pradesh.

Location: Prayagraj, Uttar Pradesh, India.

WEATHER CONDITIONS:
Temperature: ${weather.temperature}°C
Humidity: ${weather.humidity}%
Condition: ${weather.condition}

MANDI MARKET PRICES:
${pricesSummary}

LATEST MUSHROOM RESEARCH ARTICLES:
${articlesSummary}

Include these sections exactly:
# Weather Impact
# Mushroom Market Prices
# Research Updates
# Farming Advice
# Contamination Risk

Use simple, professional language suitable for farmers.
Limit response to 200–250 words.
  `;

  try {
    const response = await currentAi.models.generateContent({
      model: "gemini-2.5-flash",
      contents: dataPrompt,
      config: {
        systemInstruction: SYSTEM_PROMPT,
        temperature: 0.7,
      },
    });

    const reportText = response.text;

    if (!reportText || reportText.trim() === "") {
      throw new Error("Empty report generated");
    }

    return reportText;
  } catch (error) {
    console.error("Gemini API error:", error);

    // Fallback report using raw data
    const fallbackPrices =
      prices.length > 0
        ? prices.map((p) => `${p.name} ${p.price}`).join("\n")
        : "Data unavailable";

    const fallbackResearch =
      articles.length > 0
        ? articles
            .slice(0, 3)
            .map((a) => `- ${a.title}`)
            .join("\n")
        : "No new articles today";

    return `Daily Mushroom Update – Prayagraj

# Weather Impact
Temperature ${weather.temperature}°C
Humidity ${weather.humidity}%
Condition: ${weather.condition}

# Mushroom Market Prices
${fallbackPrices}

# Research Updates
${fallbackResearch}

# Farming Advice
- Maintain humidity between 75–85%.
- Ensure proper ventilation.

# Contamination Risk
Note: Unable to generate AI research summary today. Please review the collected data manually.`;
  }
};
