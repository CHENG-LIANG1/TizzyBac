import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Tizzy Bac｜專輯作品檔案",
  description: "從 2003 到 2026，一份沿著鋼琴、鼓與低音前進的 Tizzy Bac 非官方作品檔案。",
  openGraph: {
    title: "Tizzy Bac｜在末日以前，把名字說出口",
    description: "翻開每一張唱片，也翻開那些我們還沒說完的話。",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="zh-Hant">
      <body>{children}</body>
    </html>
  );
}
