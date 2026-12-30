'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ConsultCtaButton } from '@/components/consult-cta-button';

export function HeroShowcase() {
  const easeOut = [0.25, 0.46, 0.45, 0.94] as const;

  return (
    <section className="relative">
      <motion.h1
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, delay: 0.1, ease: easeOut }}
        className="max-w-3xl font-serif text-4xl font-normal leading-[1.15] text-[#1a1a1a] md:text-6xl md:leading-[1.1]"
      >
        <span className="block">새 휴대폰,</span>
        <span className="mt-2 block">나에게 맞는 조건으로</span>
      </motion.h1>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.3 }}
        className="mt-8 max-w-2xl text-base leading-8 text-[#5a5a5a]"
      >
        연락처를 남겨주시면 24시간 안에 연락드려 기기와 요금제, 지원금을 하나씩 설명해 드립니다. 사이트에서 결제하는
        일은 없습니다.
      </motion.p>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.4 }}
        className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4"
      >
        <ConsultCtaButton className="inline-flex bg-[#9a6347] px-7 py-3.5 text-base text-[#faf9f7] transition-colors duration-300 hover:bg-[#7d4f38]">
          상담 신청하기
        </ConsultCtaButton>
        <Link href="/devices" className="py-3 text-base text-[#5a5a5a] underline decoration-[#9a6347] underline-offset-4 hover:text-[#1a1a1a]">
          기기 먼저 둘러보기
        </Link>
      </motion.div>
    </section>
  );
}
