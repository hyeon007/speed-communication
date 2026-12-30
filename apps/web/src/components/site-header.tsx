'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ConsultCtaButton } from '@/components/consult-cta-button';
import { siteConfig } from '@/lib/site-config';

const NAV_ITEMS = [
  { href: '/devices', label: '기기 라인업' },
  { href: '/plans', label: '요금제' },
  { href: '/compare', label: '비교' },
  { href: '/faq', label: 'FAQ' },
];

export function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 border-b border-[#e5e0d8] bg-[#faf9f7]">
      <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-x-8 px-6 pt-3 md:px-12 md:py-3">
        <Link href="/" className="py-2 text-lg font-medium text-[#1a1a1a]">
          {siteConfig.name}
        </Link>
        <nav
          aria-label="주요 메뉴"
          className="order-last flex w-full justify-between md:order-none md:ml-auto md:w-auto md:gap-8"
        >
          {NAV_ITEMS.map(({ href, label }) => {
            const isCurrent = pathname === href || pathname.startsWith(`${href}/`);
            return (
              <Link
                key={href}
                href={href}
                aria-current={isCurrent ? 'page' : undefined}
                className={`py-3 text-sm md:text-base transition-colors duration-300 hover:text-[#1a1a1a] ${
                  isCurrent ? 'font-medium text-[#9a6347]' : 'text-[#5a5a5a]'
                }`}
              >
                {label}
              </Link>
            );
          })}
        </nav>
        <ConsultCtaButton className="bg-[#9a6347] px-5 py-2.5 text-base text-[#faf9f7] transition-colors duration-300 hover:bg-[#7d4f38]">
          상담 신청
        </ConsultCtaButton>
      </div>
    </header>
  );
}
