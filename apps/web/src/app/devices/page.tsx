import { DeviceList } from '@/components/device-list';
import { MotionSection } from '@/components/motion-presets';
import { SupportPromoNote } from '@/components/support-promo-note';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: '기기 라인업',
  description: '상담할 수 있는 아이폰과 갤럭시 목록입니다. 접는 폰, 실속형, 통신사 전용 모델도 있습니다.',
  path: '/devices',
});

export default function DevicesPage() {
  return (
    <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col px-6 pb-24 pt-12 md:px-12 md:pt-16">
      <MotionSection className="max-w-3xl">
        <h1 className="font-serif text-3xl font-normal leading-tight text-[#1a1a1a] md:text-5xl">기기 라인업</h1>
        <p className="mt-6 text-base leading-7 text-[#5a5a5a]">
          상담할 수 있는 아이폰과 갤럭시입니다. 여기 없는 기종도 상담 신청에 적어주시면 확인해 드립니다.
        </p>
      </MotionSection>
      <DeviceList />
      <SupportPromoNote className="mt-16" />
    </main>
  );
}
