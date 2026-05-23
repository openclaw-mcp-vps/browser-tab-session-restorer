import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TabVault – Restore Browser Sessions Across Devices & Crashes",
  description: "Continuously backs up open tabs, forms, and scroll positions. Restore instantly after crashes or on any device.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="99225210-36ac-465c-8316-506bf4a43f87"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
