import { NextRequest, NextResponse } from 'next/server';
import { generateAndSaveDailyReport } from '@/lib/reportService';
import { addMinutes } from 'date-fns';

export async function POST(req: NextRequest) {
  try {
    // Force generate today's report
    const now = new Date();
    const istOffset = 330;
    const istDate = addMinutes(now, istOffset);
    
    const report = await generateAndSaveDailyReport(istDate);
    
    return NextResponse.json({ 
      message: 'Report generated successfully', 
      report 
    });
  } catch (error) {
    console.error('Error in /api/generate:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
