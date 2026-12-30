import { Suspense } from 'react';
import { DeviceCompare, DeviceCompareFallback } from '@/components/device-compare';
import { MotionSection } from '@/components/motion-presets';
import { SupportPromoNote } from '@/components/support-promo-note';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: '기기 비교',
  description: '아이폰과 갤럭시 중 두 기종을 골라 화면, 무게, 카메라, 배터리, 용량을 나란히 비교해 보세요.',
  path: '/compare',
});

export default function ComparePage() {
  return (
    <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col px-6 pb-24 pt-12 md:px-12 md:pt-16">
      <MotionSection className="max-w-3xl">
        <h1 className="font-serif text-3xl font-normal leading-tight text-[#1a1a1a] md:text-5xl">기기 비교</h1>
        <p className="mt-6 text-base leading-7 text-[#5a5a5a]">비교할 기기를 두 개 골라주세요.</p>
      </MotionSection>
      <Suspense fallback={<DeviceCompareFallback />}>
        <DeviceCompare />
      </Suspense>
      <SupportPromoNote className="mt-6" />
    </main>
  );
}
