CREATE TYPE "JobStatus" AS ENUM ('PENDING', 'GENERATING', 'UPLOADING', 'SCHEDULED', 'POSTED', 'FAILED');

CREATE TABLE "VideoJob" (
  "id" TEXT PRIMARY KEY,
  "prompt" TEXT NOT NULL,
  "status" "JobStatus" NOT NULL DEFAULT 'PENDING',
  "video_url" TEXT,
  "drive_file_id" TEXT,
  "instagram_post_id" TEXT,
  "scheduled_for" TIMESTAMPTZ NOT NULL,
  "created_at" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  "updated_at" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  "error" TEXT
);

CREATE INDEX "VideoJob_scheduled_for_idx" ON "VideoJob"("scheduled_for");
