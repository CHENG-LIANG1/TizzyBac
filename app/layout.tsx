import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Tizzy Bac｜專輯作品檔案",
  description: "公路盡頭的煙、握不住的黑色氣球——以《我想你會變成這樣都是我害的》的色調為底片，收藏 Tizzy Bac 的全部作品。",
  openGraph: {
    title: "Tizzy Bac｜我想你會變成這樣，都是我害的",
    description: "一份以 2006 年專輯色調為底片的非官方作品檔案，2003—2026。",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="zh-Hant">
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
