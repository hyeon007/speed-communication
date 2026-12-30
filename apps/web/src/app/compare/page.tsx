import { ConsultCtaButton } from '@/components/consult-cta-button';
import { MotionSection } from '@/components/motion-presets';
import { SupportPromoNote } from '@/components/support-promo-note';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: '기기 비교',
  description: 'iPhone 18 Pro와 Galaxy S26 Ultra를 카메라, 화면, 배터리로 나눠 비교합니다.',
  path: '/compare',
});

const comparisonRows = [
  { key: '카메라', iphone: '프로 카메라, 영상 흔들림 보정', galaxy: '울트라 카메라, 고배율 줌' },
  { key: '화면', iphone: '고주사율 OLED', galaxy: '고주사율 AMOLED, 큰 화면' },
  { key: '배터리', iphone: '전력 효율에 중점', galaxy: '대용량 배터리, 고속 충전' },
  { key: '이런 분께', iphone: '영상을 자주 찍고 편집하는 분', galaxy: '여러 앱을 함께 띄워 쓰는 분' },
];

export default function ComparePage() {
  return (
    <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col px-6 pb-24 pt-12 md:px-12 md:pt-16">
      <MotionSection className="max-w-3xl">
        <h1 className="font-serif text-3xl font-normal leading-tight text-[#1a1a1a] md:text-5xl">기기 비교</h1>
        <p className="mt-6 text-sm leading-7 text-[#5a5a5a]">
          두 기기에서 다른 부분만 간단히 적었습니다. 자세한 사양은 기기 페이지의 제조사 링크에서 볼 수 있습니다.
        </p>
      </MotionSection>

      <MotionSection className="mt-24 overflow-x-auto border-t border-[#e5e0d8]" delay={0.05}>
        <table className="w-full border-collapse text-left">
          <thead>
            <tr className="border-b border-[#e5e0d8] text-sm text-[#9a6347]">
              <th className="px-4 py-4 font-medium">항목</th>
              <th className="px-4 py-4 font-medium">iPhone 18 Pro</th>
              <th className="px-4 py-4 font-medium">Galaxy S26 Ultra</th>
            </tr>
          </thead>
          <tbody>
            {comparisonRows.map((row, index) => (
              <tr
                key={row.key}
                className="animate-fade-in-up-fast border-b border-[#e5e0d8] text-sm text-[#5a5a5a] opacity-0 last:border-b-0"
                style={{ animationDelay: `${0.18 + index * 0.08}s` }}
              >
                <th className="px-4 py-4 font-medium text-[#1a1a1a]">{row.key}</th>
                <td className="px-4 py-4">{row.iphone}</td>
                <td className="px-4 py-4">{row.galaxy}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </MotionSection>

      <MotionSection className="mt-24" delay={0.1}>
        <ConsultCtaButton className="inline-flex bg-[#9a6347] px-7 py-3.5 text-sm text-[#faf9f7] transition-colors duration-300 hover:bg-[#7d4f38]">
          상담 신청하기
        </ConsultCtaButton>
        <SupportPromoNote className="mt-6" />
      </MotionSection>
    </main>
  );
}
