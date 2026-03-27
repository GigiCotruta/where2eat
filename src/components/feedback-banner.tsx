"use client";

import { useEffect } from "react";

export function FeedbackBanner({
  type,
  message,
  onClose
}: {
  type: "success" | "error";
  message: string;
  onClose: () => void;
}) {
  useEffect(() => {
    const timer = window.setTimeout(onClose, 3200);
    return () => window.clearTimeout(timer);
  }, [onClose]);

  return (
    <div
      className={`rounded-xl px-4 py-3 text-sm font-semibold ${
        type === "success"
          ? "border border-emerald-200 bg-emerald-50 text-emerald-800"
          : "border border-rose-200 bg-rose-50 text-rose-800"
      }`}
    >
      {message}
    </div>
  );
}
