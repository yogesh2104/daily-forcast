import { prisma } from "./prisma";
import { getWeatherData } from "./weatherAgent";
import { getMandiPrices } from "./mandiAgent";
import { fetchRSSArticles } from "./rssAgent";
import { generateResearchReport } from "./researchAgent";
import { startOfDay } from "date-fns";

export const generateAndSaveDailyReport = async (date: Date) => {
  const targetDate = startOfDay(date);

  // Check if report already exists for this date
  const existingReport = await prisma.dailyReport.findUnique({
    where: { date: targetDate },
  });

  if (existingReport) {
    return existingReport;
  }

  // Collect data
  const [weather, prices, articles] = await Promise.all([
    getWeatherData(),
    getMandiPrices(),
    fetchRSSArticles(),
  ]);

  // Generate research summary
  const reportContent = await generateResearchReport(weather, prices, articles);

  // Save to database with validation
  if (!weather || !prices) {
    console.error(
      "Missing mandatory data (weather/prices) for report generation:",
      {
        weather: !!weather,
        prices: !!prices,
      },
    );
    throw new Error("Missing mandatory data for report generation");
  }

  const createdReport = await prisma.dailyReport.create({
    data: {
      date: targetDate,
      report: reportContent,
      weather: JSON.parse(JSON.stringify(weather)),
      prices: JSON.parse(JSON.stringify(prices)),
      articles: JSON.parse(JSON.stringify(articles)),
    },
  });

  return createdReport;
};

export const getReportForDate = async (date: Date) => {
  const targetDate = startOfDay(date);
  return await prisma.dailyReport.findUnique({
    where: { date: targetDate },
  });
};
