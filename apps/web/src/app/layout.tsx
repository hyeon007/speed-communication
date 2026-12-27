import type { Metadata } from "next";
import { Geist, Noto_Serif_KR, Playfair_Display } from "next/font/google";
import Link from "next/link";
import { ConsultModalProvider } from '@/components/consult-modal-provider';
import { SiteHeader } from '@/components/site-header';
import { siteUrl } from '@/lib/seo';
import "pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css";
import "./globals.css";
import { siteConfig } from "@/lib/site-config";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const playfairDisplay = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: "400",
});

// Korean headings. Split into many small files that load only as needed, so not preloaded.
const notoSerifKr = Noto_Serif_KR({
  variable: "--font-noto-serif-kr",
  weight: "400",
  preload: false,
});

// Titles, descriptions and share tags are set per page through pageMetadata().
export const metadata: Metadata = {
  title: { default: siteConfig.name, template: `%s | ${siteConfig.name}` },
  formatDetection: { email: false, address: false, telephone: false },
  ...(siteUrl ? { metadataBase: new URL(siteUrl) } : {}),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ko"
      className={`${geistSans.variable} ${playfairDisplay.variable} ${notoSerifKr.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <ConsultModalProvider>
          <SiteHeader />
          {children}
        </ConsultModalProvider>
        <footer className="mx-auto mt-auto w-full max-w-6xl px-6 pb-12 pt-8 text-xs text-[#6b6b6b] md:px-12">
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#e5e0d8] pt-6">
            <p className="font-light">© {new Date().getFullYear()} {siteConfig.name}</p>
            <div className="flex flex-wrap items-center gap-6">
              <Link href="/faq" className="hover:text-[#1a1a1a] transition-colors duration-500">
                FAQ
              </Link>
              <Link href="/privacy" className="hover:text-[#1a1a1a] transition-colors duration-500">
                개인정보처리방침
              </Link>
              <Link href="/terms" className="hover:text-[#1a1a1a] transition-colors duration-500">
                이용약관
              </Link>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
