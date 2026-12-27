import { ConsultForm } from '@/components/consult-form';
import { MotionSection } from '@/components/motion-presets';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: '상담 신청',
  description: '이름과 연락처, 관심 기기를 남기면 가입 조건을 확인한 뒤 24시간 내 연락드립니다. 온라인 결제는 없습니다.',
  path: '/consult',
});

export default function ConsultPage() {
  return (
    <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col px-6 pb-24 pt-12 md:px-12 md:pt-16">
      <MotionSection>
        <h1 className="font-serif text-3xl font-normal leading-tight text-[#1a1a1a] md:text-4xl">상담 신청 접수</h1>
        <p className="mt-6 text-sm leading-7 text-[#5a5a5a]">
          접수 확인 후 24시간 내 연락드립니다. 가격·지원금은 가입 조건을 확인한 뒤 당일 기준으로 안내드립니다.
        </p>
      </MotionSection>
      <ConsultForm layout="page" />
    </main>
  );
}
