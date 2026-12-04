import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import { store } from "@/data/store";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "cyrillic"],
});

// Адрес сайта для абсолютных ссылок в Open Graph. Задаётся переменной SITE_URL при деплое.
const siteUrl = process.env.SITE_URL || "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: store.meta.title,
  description: store.meta.description,
  openGraph: {
    title: store.meta.title,
    description: store.meta.description,
    siteName: store.fullName,
    locale: store.meta.locale,
    type: "website",
    url: "/",
    images: [
      {
        url: store.meta.ogImage.src,
        width: store.meta.ogImage.width,
        height: store.meta.ogImage.height,
        alt: store.meta.ogImage.alt,
      },
    ],
  },
  // Демо-сайт не должен попадать в поисковую выдачу.
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: "#0a0a0a",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ru" className={`${inter.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col font-sans">{children}</body>
    </html>
  );
}
