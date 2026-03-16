import cron from "node-cron";
import axios from "axios";

// Daily at 10 AM IST
// Since the server usually runs in UTC, 10 AM IST is 4:30 AM UTC.
// 0 10 * * * (if server is in IST)
// 30 4 * * * (if server is in UTC)

const cronSchedule = "30 4 * * *";

console.log(
  `Scheduler started. Schedule: ${cronSchedule} (4:30 AM UTC / 10:00 AM IST)`,
);

cron.schedule(cronSchedule, async () => {
  console.log("Running daily report generation task...");
  try {
    // We can call the internal API or the service directly.
    // Calling the API ensures all environment variables and context are used as in the app.
    const baseUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";
    const response = await axios.post(`${baseUrl}/api/generate`);
    console.log("Report generation triggered:", response.data);
  } catch (error) {
    console.error("Error triggering daily report generation:", error);
  }
});
