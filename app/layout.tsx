import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ChangelogAI — Auto-generate changelogs from GitHub commits",
  description: "Analyzes commit messages and PR descriptions to automatically generate formatted changelogs with categorized changes. Built for open source maintainers, product managers, and release engineers."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="536ef835-914a-48cf-aba7-c6e9ae889268"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
