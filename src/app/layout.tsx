import type { Metadata } from "next";
import { Inter, Noto_Sans_TC } from "next/font/google";
import { ETFS } from "@/constants/etfs";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const notoSansTc = Noto_Sans_TC({
  variable: "--font-noto-sans-tc",
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "美債 ETF 整股餘數計算與比較器",
  description: `懶人整股資金配置工具 · 支援鎖定倍數與即時抓價雙模式，自動找出剩餘零錢最少的美債 ETF 標的。`,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="zh-Hant"
      className={`${inter.variable} ${notoSansTc.variable} h-full antialiased`}
    >
      <body className="min-h-full font-sans bg-slate-50 text-slate-800">
        {children}
      </body>
    </html>
  );
}
