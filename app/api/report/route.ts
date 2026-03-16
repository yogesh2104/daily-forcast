import { NextRequest, NextResponse } from "next/server";
import {
  generateAndSaveDailyReport,
  getReportForDate,
} from "@/lib/reportService";
import { subDays, addMinutes } from "date-fns";

export async function GET(req: NextRequest) {
  try {
    // Current time in UTC
    const now = new Date();

    // Convert to IST (UTC + 5:30)
    const istOffset = 330; // 5 hours 30 minutes
    const istDate = addMinutes(now, istOffset);

    const istHours = istDate.getHours();

    let targetDate: Date;

    // Target time is now 10AM IST (16:00)
    if (istHours < 10) {
      // Before 10AM IST, show yesterday's report
      targetDate = subDays(istDate, 1);
    } else {
      // After 10AM IST, show today's report
      targetDate = istDate;
    }

    let report = await getReportForDate(targetDate);

    // If report is missing and it's after 10AM, generate it asynchronously
    if (!report && istHours >= 10) {
      // Trigger generation without awaiting to prevent blocking the API
      generateAndSaveDailyReport(targetDate).catch((err) => {
        console.error("Async report generation failed:", err);
      });

      return NextResponse.json(
        {
          status: "generating",
          message:
            "Daily report is being generated. Please check back in a few seconds.",
        },
        { status: 202 },
      );
    }

    if (!report) {
      return NextResponse.json(
        { message: "Report not found for target date" },
        { status: 404 },
      );
    }

    return NextResponse.json(report);
  } catch (error) {
    console.error("Error in /api/report:", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 },
    );
  }
}
