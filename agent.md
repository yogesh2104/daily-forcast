# AI Mushroom Farming Intelligence System

## Project Goal

Build a production-ready **Next.js application** that automatically generates **daily mushroom farming intelligence reports** for farmers in **Prayagraj, Uttar Pradesh, India**.

The system should collect data from multiple sources, analyze it with an LLM (Gemini), and generate **farmer-friendly reports**.

The system runs **once per day at 10 AM IST**.

Rules:

* Before **10 AM** → show **previous day's report**
* After **10 AM** → show **today's report**

---

# Tech Stack

Frontend
Next.js(App Router)
TypeScript
TailwindCSS

Backend
Next.js API Routes

Database
MongoDB
Prisma ORM

AI
Google Gemini API

Crawler
Axios
Cheerio

Scheduler
Node-cron

Utilities
date-fns

---

# Core Features

The system must implement these features:

### 1 Mandi Price Tracking

Track mushroom prices from Indian mandi markets.

### 2 Weather Monitoring

Track humidity and temperature for Prayagraj.

### 3 Agriculture Website Monitoring

Scan **20+ agriculture websites daily**.

### 4 Mushroom-Specific Filtering

Only collect articles related to mushroom farming.

### 5 AI Research Summaries

Use Gemini to convert raw data into farmer advice.

### 6 Daily Report Generation

Generate one daily farming report at **4 PM IST**.

### 7 Smart API Logic

Return correct report based on time of day.

---

# System Architecture

User Request
│
▼

Next.js API

│

Check Database

│

If report exists → return

If not → generate report

│

Save report

│

Return result

---

# Data Sources

The system must gather information from these categories.

## Mandi Price Sources

Agmarknet
State mandi portals
Wholesale vegetable markets

Focus commodities:

Oyster mushroom
Button mushroom

---

## Weather Source

OpenWeatherMap API

Location:

Prayagraj, Uttar Pradesh, India

Important parameters:

temperature
humidity
rain probability

Humidity is critical for mushroom cultivation.

---

## Agriculture Websites

The crawler must monitor at least **20 agriculture websites**.

Examples:

agrifarming.in
krishijagran.com
nhb.gov.in
farmer.gov.in
icar.org.in
agriexchange.apeda.gov.in
agweb.com
agriculturetoday.in
freshplaza.com

Mushroom specific:

mushroomobserver.org
themushroomcouncil.com

The crawler should extract:

article title
article link
article content

---

# Folder Structure

/app
/api
/report
route.ts
/generate
route.ts

/lib
crawler.ts
articleParser.ts
filter.ts
mandiAgent.ts
weatherAgent.ts
researchAgent.ts
reportService.ts

/prisma
schema.prisma

/scripts
cron.ts

/components
report-view.tsx

---

# Prisma Database Schema

Use MongoDB provider.

Model:

DailyReport

Fields:

id
date
report
weather
prices
articles
createdAt

Schema structure:

id → ObjectId
date → DateTime unique
report → String
weather → Json
prices → Json
articles → Json
createdAt → DateTime

---

# Crawler Logic

The crawler must:

1 Visit each agriculture website
2 Extract article links
3 Identify articles mentioning "mushroom"
4 Fetch full article content
5 Store article content for summarization

Only include content containing keywords:

mushroom
oyster mushroom
button mushroom
spawn
fungus cultivation
substrate

---

# Mandi Price Agent

Fetch mushroom prices from mandi data.

Return structure:

[
{
name: "Oyster Mushroom",
price: "180/kg"
}
]

---

# Weather Agent

Fetch weather data from OpenWeatherMap.

Return structure:

{
temperature,
humidity,
weather_condition
}

---

# LLM Research Agent

Use Gemini API.

Prompt requirements:

The LLM must generate a **farmer-friendly report**.

Report sections:

Weather impact on mushroom farming

Mushroom mandi prices

Latest research updates

Farming advice

Contamination warnings

Practical tips

Language must be simple and clear.

---

# Cron Job

The system must generate the report automatically.

Cron schedule:

0 10 * * *

Meaning:

Run **daily at 10 AM IST**.

Cron flow:

Collect weather data

Collect mandi price data

Crawl agriculture websites

Filter mushroom articles

Generate Gemini report

Save report in database

---

# API Route Logic

Endpoint:

/api/report

Steps:

1 Get current IST time

2 If time < 10:00

targetDate = yesterday

3 If time ≥ 10:00

targetDate = today

4 Query database for report using targetDate

5 If report exists → return it

6 If report missing and time ≥ 10:00 → generate report

Return JSON:

{
date,
report,
weather,
prices,
articles
}

---

# Frontend Dashboard

Create a dashboard page showing:

Daily Mushroom Farming Update

Sections:

Weather

Market Prices

AI Farming Advice

Research Updates

Contamination Warning

UI must be mobile-friendly for farmers.

---

# Example Output

Date
Daily Mushroom Farming Update – Prayagraj

Weather
Temperature 27°C
Humidity 82%

Market Prices

Oyster Mushroom ₹185/kg
Button Mushroom ₹210/kg

Research Updates

New substrate mixtures improve oyster mushroom yield.
High humidity conditions increase contamination risk.

Advice

Maintain humidity between 75–85%.
Ensure proper air ventilation.

Warning

High humidity increases mold contamination risk.

---

# Environment Variables

DATABASE_URL

GEMINI_API_KEY

OPENWEATHER_KEY

---

# Performance Requirements

Only **one report generated per day**.

Database must enforce **unique date constraint**.

---


# Development Objective

Build a scalable **AI agriculture intelligence system focused on mushroom farming** that automatically researches internet sources, tracks mandi prices, and delivers **daily actionable insights to farmers in Prayagraj**.
