import { NextResponse } from "next/server";
import { getHealthReport } from "@/lib/health";

export async function GET() {
  const report = await getHealthReport();

  return NextResponse.json(report, {
    status: 200,
    headers: {
      "Cache-Control": "no-store, max-age=0",
    },
  });
}
