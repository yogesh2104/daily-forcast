import axios from "axios";

export interface WeatherData {
  temperature: number;
  humidity: number;
  condition: string;
}

export const getWeatherData = async (): Promise<WeatherData> => {
  const apiKey = process.env.OPENWEATHER_KEY;
  const lat = 25.4683;
  const lon = 81.8546;
  const url = `https://api.openweathermap.org/data/3.0/onecall?lat=${lat}&lon=${lon}&units=metric&exclude=minutely,hourly,daily,alerts&appid=${apiKey}`;

  const fallbackData: WeatherData = {
    temperature: 28,
    humidity: 75,
    condition: "data unavailable",
  };

  if (!apiKey) {
    console.error("OpenWeather API key is missing");
    return fallbackData;
  }

  try {
    const response = await axios.get(url);
    const { current } = response.data;
    console.log("current", current);

    return {
      temperature: current.temp,
      humidity: current.humidity,
      condition: current.weather[0].description,
    };
  } catch (error: any) {
    console.error(
      "Error fetching weather data:",
      error.response?.status || error.message,
    );
    return fallbackData;
  }
};
