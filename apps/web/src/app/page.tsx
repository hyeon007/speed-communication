import { ConsultCtaButton } from '@/components/consult-cta-button';
import { HeroShowcase } from '@/components/hero-showcase';
import { MotionItem, MotionSection, MotionStagger } from '@/components/motion-presets';
import { SupportPromoNote } from '@/components/support-promo-note';
import { pageMetadata } from '@/lib/seo';
import { contactPhoneHref, siteConfig } from '@/lib/site-config';

export const metadata = {
  ...pageMetadata({
    title: '휴대폰 상담',
    description:
      '아이폰과 갤럭시 개통 상담. 연락처를 남기면 24시간 안에 연락드려 기기, 요금제, 가족결합 할인을 설명해 드립니다.',
    path: '/',
  }),
  title: { absolute: `${siteConfig.name} | 휴대폰 개통 상담` },
};

export default function Home() {
  return (
    <>
      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col px-6 pb-24 pt-12 md:px-12 md:pt-16">
        <HeroShowcase />

        <MotionStagger className="mt-24 grid gap-8 md:mt-32 md:grid-cols-3 md:gap-12" delayChildren={0.15}>
          {[
            { title: '기기 고르기', desc: '예산과 자주 쓰는 기능을 듣고 맞는 기종과 용량을 골라 드립니다.' },
            { title: '요금제 비교', desc: 'SKT, KT, LG U+, 알뜰폰 중에서 데이터 사용량에 맞는 요금제를 찾아 드립니다.' },
            { title: '가족결합 확인', desc: '가족 회선과 묶어서 할인을 받을 수 있는지 함께 봐 드립니다.' },
          ].map((item) => (
            <MotionItem key={item.title} className="border-t border-[#e5e0d8] pt-8">
                <h2 className="font-serif text-2xl font-normal text-[#1a1a1a]">{item.title}</h2>
                <p className="mt-4 text-base leading-7 text-[#5a5a5a]">{item.desc}</p>
            </MotionItem>
          ))}
        </MotionStagger>

        <MotionSection className="mt-24 border-t border-[#e5e0d8] pt-16 md:mt-32 md:pt-24" delay={0.1}>
          <div className="max-w-2xl">
            <h2 className="font-serif text-3xl font-normal leading-tight text-[#1a1a1a] md:text-4xl">
              마음에 둔 기기가 없어도 괜찮습니다
            </h2>
            <p className="mt-6 text-base leading-7 text-[#5a5a5a]">
              관심 기기 칸에 ‘미정’이라고 적어주세요. 연락 가능한 시간을 남겨주시면 그 시간을 참고해 연락드립니다.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <ConsultCtaButton className="inline-flex bg-[#9a6347] px-7 py-3.5 text-base text-[#faf9f7] transition-colors duration-300 hover:bg-[#7d4f38]">
                상담 신청하기
              </ConsultCtaButton>
              {siteConfig.contactPhone ? (
                <a
                  href={contactPhoneHref}
                  className="gallery-link px-8 py-3.5 text-base text-[#5a5a5a] transition-colors duration-500 hover:text-[#1a1a1a]"
                >
                  전화 문의 {siteConfig.contactPhone}
                </a>
              ) : null}
            </div>
            <SupportPromoNote className="mt-8" />
          </div>
        </MotionSection>
      </main>
    </>
  );
}
