"use client";

import clsx from "clsx";

const VARIANTS: Record<string, { label: string; className: string }> = {
  PENDING: { label: "Pending", className: "bg-neutral-800 text-neutral-200" },
  GENERATING: { label: "Generating", className: "bg-blue-700/30 text-blue-300 border border-blue-700/60" },
  UPLOADING: { label: "Uploading", className: "bg-purple-700/30 text-purple-300 border border-purple-700/60" },
  SCHEDULED: { label: "Scheduled", className: "bg-amber-600/30 text-amber-300 border border-amber-600/70" },
  POSTED: { label: "Posted", className: "bg-emerald-700/30 text-emerald-300 border border-emerald-700/60" },
  FAILED: { label: "Failed", className: "bg-red-700/30 text-red-300 border border-red-700/60" }
};

export function JobStatusBadge({ status }: { status: string }) {
  const variant = VARIANTS[status] ?? VARIANTS.PENDING;
  return (
    <span
      className={clsx(
        "inline-flex items-center rounded-full px-3 py-1 text-xs font-medium uppercase tracking-widest border",
        variant.className
      )}
    >
      {variant.label}
    </span>
  );
}
