import type { Metadata } from "next";
import "./globals.css";
import { LayoutFeedback } from "@/components/layout-feedback";
import { SiteHeader } from "@/components/site-header";
import { AppProvider } from "@/lib/app-context";

export const metadata: Metadata = {
  title: "Team Lunch Planner",
  description: "Office lunch discovery, voting, favourites, and weekly winner tracking"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <AppProvider>
          <SiteHeader />
          <LayoutFeedback />
          <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8">{children}</main>
        </AppProvider>
      </body>
    </html>
  );
}
