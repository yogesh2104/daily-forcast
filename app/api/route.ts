import { NextResponse } from "next/server";

export async function GET() {
  try {
    return NextResponse.json({
      id: "not-available",
      data: "not-available",
    });
  } catch (error: unknown) {
    return NextResponse.json({
      id: "not-available",
      data: "not-available",
    });
  }
}
