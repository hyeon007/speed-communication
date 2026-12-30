import { ConsultCtaButton } from '@/components/consult-cta-button';
import { MotionItem, MotionSection, MotionStagger } from '@/components/motion-presets';
import { SupportPromoNote } from '@/components/support-promo-note';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: '요금제 상담',
  description: '데이터 사용량과 가족결합, 약정을 확인해 SKT, KT, LG U+, 알뜰폰 요금제를 비교해 드립니다.',
  path: '/plans',
});

// Usage profiles, not products: actual plans and prices differ by carrier and change often,
// so the page points customers to a consultation instead of listing fixed fees.
const plans = [
  {
    name: '알뜰하게',
    summary: '데이터를 적게 쓰고 통신비를 줄이고 싶은 분',
    features: ['알뜰폰 요금제 비교', '소용량 데이터 요금제', '자급제·기존 기기 유지 상담'],
  },
  {
    name: '넉넉하게',
    summary: '영상·SNS를 자주 보는 분',
    features: ['중·대용량 데이터 요금제', '기기 변경과 함께 조건 비교', '선택약정·결합 할인 확인'],
  },
  {
    name: '무제한으로',
    summary: '데이터 걱정 없이 쓰고 싶은 분',
    features: ['무제한 요금제', '가족결합 할인 금액 확인', '테더링·로밍 제공량 확인'],
  },
];

export default function PlansPage() {
  return (
    <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col px-6 pb-24 pt-12 md:px-12 md:pt-16">
      <MotionSection className="max-w-3xl">
        <h1 className="font-serif text-3xl font-normal leading-tight text-[#1a1a1a] md:text-5xl">요금제 상담</h1>
        <p className="mt-6 text-base leading-7 text-[#5a5a5a]">
          요금제는 통신사마다 다르고 자주 바뀝니다. 한 달 데이터 사용량과 가족결합 여부, 남은 약정을 알려주시면 SKT, KT,
          LG U+, 알뜰폰 요금제를 비교해 드립니다.
        </p>
      </MotionSection>

      <MotionStagger className="mt-24 grid gap-8 md:grid-cols-3 md:gap-12" delayChildren={0.16}>
        {plans.map((plan) => (
          <MotionItem key={plan.name} className="border-t border-[#e5e0d8] pt-8">
              <h2 className="font-serif text-2xl font-normal text-[#1a1a1a]">{plan.name}</h2>
              <p className="mt-4 text-base leading-7 text-[#9a6347]">{plan.summary}</p>
              <ul className="mt-6 list-disc space-y-2 pl-4 text-base leading-7 text-[#5a5a5a]">
                {plan.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
          </MotionItem>
        ))}
      </MotionStagger>

      <MotionSection className="mt-24" delay={0.1}>
        <ConsultCtaButton className="inline-flex bg-[#9a6347] px-7 py-3.5 text-base text-[#faf9f7] transition-colors duration-300 hover:bg-[#7d4f38]">
          요금제 상담 신청하기
        </ConsultCtaButton>
        <SupportPromoNote className="mt-6 max-w-3xl" />
      </MotionSection>
    </main>
  );
}
