"use client";

import { FormEvent, useEffect, useState } from "react";
import { JobStatusBadge } from "@/components/job-status-badge";
import { createJob, fetchJobs } from "@/lib/client";

type Job = Awaited<ReturnType<typeof fetchJobs>>[number];

export default function HomePage() {
  const [prompt, setPrompt] = useState("");
  const [loading, setLoading] = useState(false);
  const [jobs, setJobs] = useState<Job[]>([]);
  const [error, setError] = useState<string | null>(null);

  const refreshJobs = async () => {
    try {
      const response = await fetchJobs();
      setJobs(response);
    } catch (err) {
      console.error(err);
      setError("Failed to load jobs.");
    }
  };

  useEffect(() => {
    refreshJobs();
    const id = setInterval(refreshJobs, 10_000);
    return () => clearInterval(id);
  }, []);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!prompt.trim()) return;
    setLoading(true);
    setError(null);
    try {
      await createJob({ prompt });
      setPrompt("");
      await refreshJobs();
    } catch (err: unknown) {
      console.error(err);
      setError("Failed to queue video generation.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="max-w-4xl mx-auto px-6 py-14 space-y-12">
      <section>
        <h1 className="text-4xl font-semibold tracking-tight">
          Automated Video Publisher
        </h1>
        <p className="text-neutral-400 mt-3 max-w-2xl leading-relaxed">
          Generate daily videos from prompts, store them safely, and publish
          straight to Instagram. Provide the creative direction and let the
          agent handle the rest.
        </p>
      </section>
      <section>
        <form
          onSubmit={handleSubmit}
          className="space-y-4 bg-neutral-900/40 border border-neutral-800 p-6 rounded-2xl shadow-xl"
        >
          <div className="flex flex-col space-y-2">
            <label htmlFor="prompt" className="text-sm uppercase tracking-wide text-neutral-400">
              Video Prompt
            </label>
            <textarea
              id="prompt"
              name="prompt"
              value={prompt}
              onChange={(event) => setPrompt(event.target.value)}
              rows={4}
              className="w-full rounded-xl border border-neutral-800 bg-neutral-950 focus:border-blue-500 focus:outline-none p-4 text-base resize-y"
              placeholder="Create a 30-second promo for our new AI-powered productivity app featuring abstract neon visuals..."
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="inline-flex items-center justify-center rounded-full bg-blue-600 hover:bg-blue-500 transition-colors px-6 py-3 font-medium disabled:opacity-40 disabled:cursor-not-allowed"
          >
            {loading ? "Queuing..." : "Queue Video"}
          </button>
          {error && (
            <p className="text-red-400 text-sm">
              {error}
            </p>
          )}
        </form>
      </section>
      <section className="space-y-4">
        <header className="flex items-center justify-between">
          <h2 className="text-xl font-semibold">Upcoming & Recent Jobs</h2>
          <button
            type="button"
            onClick={refreshJobs}
            className="text-sm text-neutral-400 hover:text-neutral-200 transition"
          >
            Refresh
          </button>
        </header>
        {jobs.length === 0 ? (
          <p className="text-neutral-500">
            No jobs queued yet. Submit a prompt to get started.
          </p>
        ) : (
          <ul className="space-y-3">
            {jobs.map((job) => (
              <li
                key={job.id}
                className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 border border-neutral-800/60 rounded-xl px-5 py-4 bg-neutral-900/40"
              >
                <div className="space-y-1">
                  <p className="font-medium">{job.prompt}</p>
                  <p className="text-sm text-neutral-500">
                    Scheduled for: {new Date(job.scheduledFor).toLocaleString()}
                  </p>
                  {job.error && (
                    <p className="text-sm text-red-400">Last error: {job.error}</p>
                  )}
                </div>
                <div className="flex flex-col items-start md:items-end gap-2">
                  <JobStatusBadge status={job.status} />
                  {job.videoUrl && (
                    <a
                      href={job.videoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-sm text-blue-400 hover:text-blue-300 transition"
                    >
                      View video
                    </a>
                  )}
                  {job.instagramPostId && (
                    <span className="text-xs text-neutral-500">
                      IG Post ID: {job.instagramPostId}
                    </span>
                  )}
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  );
}
