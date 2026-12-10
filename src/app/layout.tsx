// coding-standard: maintained
import type { Metadata } from "next";
import { Geist_Mono, Inter } from "next/font/google";
import { QueryProvider } from "@/providers";
import { env } from "@/lib/env";
import { themeScript } from "@/lib/theme";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: `${env.NEXT_PUBLIC_APP_NAME} — Wholesale marketplace`,
    template: `%s — ${env.NEXT_PUBLIC_APP_NAME}`,
  },
  description: "Compare wholesale prices and request quotes from suppliers.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={`${inter.variable} ${geistMono.variable} h-full antialiased lg:scroll-pt-(--layout-header-height)`}
    >
      <body className="flex min-h-full flex-col bg-background text-foreground">
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <QueryProvider>{children}</QueryProvider>
      </body>
    </html>
  );
}
