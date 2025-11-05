import { NextResponse } from "next/server";
import { z } from "zod";
import { createVideoJob, listRecentJobs } from "@/lib/job-service";

const JobPayloadSchema = z.object({
  prompt: z.string().min(10, "Prompt must be at least 10 characters."),
  scheduledFor: z
    .string()
    .datetime()
    .optional()
});

export async function GET() {
  const jobs = await listRecentJobs();
  return NextResponse.json(jobs);
}

export async function POST(request: Request) {
  const json = await request.json();
  const parsed = JobPayloadSchema.safeParse(json);

  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.flatten() },
      { status: 422 }
    );
  }

  const scheduledFor = parsed.data.scheduledFor ? new Date(parsed.data.scheduledFor) : undefined;
  const job = await createVideoJob({
    prompt: parsed.data.prompt,
    scheduledFor
  });

  return NextResponse.json(job, { status: 201 });
}
