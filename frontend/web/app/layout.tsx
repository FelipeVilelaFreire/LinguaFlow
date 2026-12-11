import type { Metadata } from "next";
import "../src/styles/globals.css";
import { AppBoot } from "@/src/components/layout";

export const metadata: Metadata = {
  applicationName: "Talkly",
  title: "Talkly",
  description: "Aprenda idiomas vivendo a historia",
  manifest: "/manifest.webmanifest",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>
        <AppBoot>{children}</AppBoot>
      </body>
    </html>
  );
}

