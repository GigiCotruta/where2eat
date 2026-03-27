"use client";

import { FeedbackBanner } from "@/components/feedback-banner";
import { useAppContext } from "@/lib/app-context";

export function LayoutFeedback() {
  const { feedback, clearFeedback } = useAppContext();

  if (!feedback) return null;

  return (
    <div className="mx-auto max-w-6xl px-4 pt-4 sm:px-6">
      <FeedbackBanner
        type={feedback.type}
        message={feedback.message}
        onClose={clearFeedback}
      />
    </div>
  );
}
