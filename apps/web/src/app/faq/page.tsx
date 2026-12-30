import { MotionItem, MotionSection, MotionStagger } from '@/components/motion-presets';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: '자주 묻는 질문',
  description: '상담 연락 시점, 번호이동과 기기변경, 알뜰폰, 가족결합 할인 등 자주 묻는 질문을 모았습니다.',
  path: '/faq',
});

const faqs = [
  {
    q: '상담 신청 후 언제 연락 오나요?',
    a: '신청하신 뒤 24시간 안에 연락드립니다. 적어주신 연락 가능 시간을 먼저 봅니다.',
  },
  {
    q: '온라인 결제도 가능한가요?',
    a: '아니요. 사이트에서는 결제를 받지 않고, 상담으로만 안내드립니다.',
  },
  {
    q: '기기 변경과 번호이동 모두 가능한가요?',
    a: '네. 신규 가입도 상담해 드립니다. 아직 정하지 못하셨으면 신청할 때 ‘상담 후 결정’을 고르시면 됩니다.',
  },
  {
    q: '알뜰폰도 상담받을 수 있나요?',
    a: '네. 통신 3사 요금제와 나란히 놓고 어느 쪽이 맞는지 비교해 드립니다.',
  },
  {
    q: '가족 결합 할인도 같이 봐주나요?',
    a: '네. 지금 쓰시는 회선으로 결합이 되는지 확인하고, 할인이 더 큰 방법을 알려드립니다.',
  },
  {
    q: '가격과 지원금은 사이트에서 바로 확인할 수 있나요?',
    a: '사이트에는 적어두지 않았습니다. 기기와 요금제, 가입 유형에 따라 다르고 자주 바뀌기 때문입니다. 신청을 남겨주시면 그날 기준 금액을 알려드립니다.',
  },
];

export default function FaqPage() {
  return (
    <main className="mx-auto flex w-full max-w-4xl flex-1 flex-col px-6 pb-24 pt-12 md:px-12 md:pt-16">
      <MotionSection>
        <header>
          <h1 className="font-serif text-3xl font-normal leading-tight text-[#1a1a1a] md:text-5xl">자주 묻는 질문</h1>
        </header>
      </MotionSection>

      <MotionStagger className="mt-24 space-y-8" delayChildren={0.1}>
        {faqs.map((item) => (
          <MotionItem key={item.q} className="border-t border-[#e5e0d8] pt-8">
              <h2 className="font-serif text-xl font-normal text-[#1a1a1a]">{item.q}</h2>
              <p className="mt-4 text-base leading-7 text-[#5a5a5a]">{item.a}</p>
          </MotionItem>
        ))}
      </MotionStagger>
    </main>
  );
}
