import Image from 'next/image';
import Link from 'next/link';
import { ConsultCtaButton } from '@/components/consult-cta-button';
import { MotionImageReveal, MotionItem, MotionSection, MotionStagger } from '@/components/motion-presets';
import { SupportPromoNote } from '@/components/support-promo-note';
import { appleDevices, galaxyDevices, type Device } from '@/lib/device-catalog';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: '기기 라인업',
  description: '상담할 수 있는 아이폰과 갤럭시 목록입니다. 통신사 전용 모델도 있습니다.',
  path: '/devices',
});

type DeviceSectionProps = {
  id: string;
  title: string;
  items: Device[];
  sectionClassName?: string;
  listClassName?: string;
};

function DeviceSection({ id, title, items, sectionClassName, listClassName }: DeviceSectionProps) {
  return (
    <section id={id} className={`mt-16 scroll-mt-32 ${sectionClassName ?? ''}`.trim()}>
      <h2 className="font-serif text-2xl font-normal text-[#1a1a1a] md:text-3xl">{title}</h2>
      <MotionStagger
        className={`mt-8 grid gap-8 md:grid-cols-2 md:gap-12 ${listClassName ?? ''}`.trim()}
        delayChildren={0.12}
      >
        {items.map((device) => (
          <MotionItem key={device.slug} className="group border-t border-[#e5e0d8] pt-8">
              {device.imageUrl ? (
                <MotionImageReveal className="relative aspect-[16/10] overflow-hidden border border-[#e5e0d8] bg-[#f5f3f0]">
                  <Image
                    src={device.imageUrl}
                    alt={device.name}
                    fill
                    sizes="(min-width: 768px) 45vw, 90vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                </MotionImageReveal>
              ) : (
                <div className="flex aspect-[16/10] items-center justify-center border border-[#e5e0d8] bg-[#f5f3f0] px-6 text-center">
                  <p className="text-xs leading-6 text-[#6b6b6b]">이미지 준비 중</p>
                </div>
              )}
              <h3 className="mt-5 font-serif text-2xl font-normal text-[#1a1a1a]">{device.name}</h3>
              <p className="mt-2 text-sm leading-7 text-[#9a6347]">{device.highlight}</p>
              {device.colors?.length ? (
                <p className="mt-2 text-sm leading-7 text-[#5a5a5a]">색상 {device.colors.join(', ')}</p>
              ) : null}
              {device.storageOptions?.length ? (
                <p className="text-sm leading-7 text-[#5a5a5a]">용량 {device.storageOptions.join(', ')}</p>
              ) : null}
              <div className="mt-6 flex flex-wrap items-center gap-4">
                <ConsultCtaButton
                  interestDevice={device.name}
                  className="inline-flex bg-[#9a6347] px-5 py-3 text-sm text-[#faf9f7] transition-colors duration-300 hover:bg-[#7d4f38]"
                >
                  상담 신청
                </ConsultCtaButton>
                <Link href={`/devices/${device.slug}`} className="gallery-link py-2 text-sm text-[#5a5a5a]">
                  자세히 보기
                </Link>
              </div>
          </MotionItem>
        ))}
      </MotionStagger>
    </section>
  );
}

export default function DevicesPage() {
  return (
    <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col px-6 pb-24 pt-12 md:px-12 md:pt-16">
      <MotionSection className="max-w-3xl">
        <h1 className="font-serif text-3xl font-normal leading-tight text-[#1a1a1a] md:text-5xl">기기 라인업</h1>
        <p className="mt-6 text-sm leading-7 text-[#5a5a5a]">
          상담할 수 있는 아이폰과 갤럭시입니다. 여기 없는 기종도 상담 신청에 적어주시면 확인해 드립니다.
        </p>
        <div className="mt-6 flex gap-6 text-sm text-[#9a6347] underline underline-offset-4 md:hidden">
          <a href="#iphone">iPhone 바로가기</a>
          <a href="#galaxy">Galaxy 바로가기</a>
        </div>
      </MotionSection>

      <div className="mt-16 grid gap-14 md:grid-cols-2 md:gap-16">
        <DeviceSection id="iphone" title="Apple iPhone" items={appleDevices} sectionClassName="mt-0" listClassName="md:grid-cols-1" />
        <DeviceSection id="galaxy" title="Samsung Galaxy" items={galaxyDevices} sectionClassName="mt-0" listClassName="md:grid-cols-1" />
      </div>
      <SupportPromoNote className="mt-16" />
    </main>
  );
}
