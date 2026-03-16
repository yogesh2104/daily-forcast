import { GoogleGenAI } from "@google/genai";
import { WeatherData } from "./weatherAgent";
import { MandiPrice } from "./mandiAgent";
import { Article } from "./crawler";

const currentAi = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

const SYSTEM_PROMPT = `
  You are an AI Agriculture Expert specialized in Mushroom Farming for Prayagraj, India.
  Your goal is to provide a daily intelligence report that is simple, professional, and farmer-friendly.
  Focus on the Prayagraj context and provide actionable advice.
  Always include a clear warning if there is a risk of contamination or mold.
  Format the output with these sections:
  # Weather Impact
  # Market Insights
  # Research & Innovation
  # Actionable Advice
  # Alerts & Warnings
`;

export const generateResearchReport = async (
  weather: WeatherData,
  prices: MandiPrice[],
  articles: Article[],
): Promise<string> => {
  const dataPrompt = `
    Generate a daily mushroom farming intelligence report for farmers in Prayagraj, Uttar Pradesh.
    
    Data for the report:
    WEATHER: Temperature ${weather.temperature}°C, Humidity ${weather.humidity}%, Condition: ${weather.condition}
    MARKET PRICES: ${prices.length > 0 ? prices.map(p => `${p.commodity}: ₹${p.price}/${p.unit}`).join(', ') : 'Price data unavailable'}
    RESEARCH ARTICLES (RSS): ${articles.length > 0 ? articles.map((a) => `- ${a.title} (${a.link})`).join("\n") : 'No new research articles found today via RSS.'}
    
    Include these sections exactly:
    Weather Impact
    Mushroom Market Prices
    Research Updates
    Farming Advice
    Contamination Risk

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
    const marketPricesList = prices.length > 0 
      ? prices.slice(0, 5).map(p => `${p.commodity} ₹${p.price}/${p.unit}`).join("\n")
      : "Data unavailable";
      
    const researchSummary = articles.length > 0
      ? articles.slice(0, 3).map(a => `- ${a.title}`).join("\n")
      : "No new articles today";

    return `Daily Mushroom Update – Prayagraj

Weather:
Temperature ${weather.temperature}°C
Humidity ${weather.humidity}%

Market Prices:
${marketPricesList}

Research:
${researchSummary}

Advice:
Maintain humidity between 75–85%.
Ensure proper ventilation.

Note: Unable to generate AI research summary today. Please review the collected data manually.`;
  }
};
