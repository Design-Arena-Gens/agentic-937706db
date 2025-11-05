import { NextResponse } from "next/server";
import { processDueJobs } from "@/lib/job-service";

export const dynamic = "force-dynamic";

export async function GET() {
  await processDueJobs();
  return NextResponse.json({ ok: true });
}
