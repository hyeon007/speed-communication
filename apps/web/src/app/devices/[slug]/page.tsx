import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ConsultCtaButton } from '@/components/consult-cta-button';
import { DevicePhoto } from '@/components/device-photo';
import { MotionItem, MotionSection, MotionStagger } from '@/components/motion-presets';
import { SupportPromoNote } from '@/components/support-promo-note';
import { allDevices, findDevice, getRelatedDevices, getSpecRows } from '@/lib/device-catalog';
import { pageMetadata } from '@/lib/seo';

export const dynamicParams = false;

export function generateStaticParams() {
  return allDevices.map((device) => ({ slug: device.slug }));
}

type DeviceDetailPageProps = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: DeviceDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const device = findDevice(slug);
  if (!device) {
    return {};
  }
  return pageMetadata({
    title: `${device.name} 사양과 상담`,
    description: `${device.name} 사양과 개통 상담. ${device.specs.display}, ${device.specs.weight}. 그날 기준 지원금을 알려드립니다.`,
    path: `/devices/${slug}`,
  });
}

export default async function DeviceDetailPage({ params }: DeviceDetailPageProps) {
  const { slug } = await params;
  const device = findDevice(slug);

  if (!device) {
    notFound();
  }

  const specRows = getSpecRows(device).filter(({ value }) => value);

  return (
    <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col px-6 pb-24 pt-12 md:px-12 md:pt-16">
      <Link href="/devices" className="self-start text-base text-[#9a6347] underline underline-offset-4">기기 라인업으로 돌아가기</Link>
      <MotionStagger className="mt-8 grid gap-12 lg:grid-cols-[1.1fr_0.9fr]" delayChildren={0.08}>
        <MotionItem>
          <DevicePhoto device={device} sizes="(min-width: 1024px) 52vw, 90vw" className="aspect-[16/10]" priority />
          {device.imageNote ? <p className="mt-3 text-sm leading-6 text-[#6b6b6b]">{device.imageNote}</p> : null}
        </MotionItem>
        <MotionItem>
          <MotionSection delay={0.04}>
            <h1 className="font-serif text-4xl font-normal leading-tight text-[#1a1a1a] md:text-5xl">{device.name}</h1>
            <p className="mt-5 text-base leading-7 text-[#9a6347]">{device.highlight}</p>
            <p className="mt-6 text-base leading-8 text-[#5a5a5a]">
              {device.description ??
                '출고가와 지원금, 월 납부금은 통신사와 가입 유형을 여쭤본 뒤 그날 기준으로 알려드립니다.'}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-3">
              <ConsultCtaButton interestDevice={device.name} className="inline-flex bg-[#9a6347] px-7 py-3.5 text-base text-[#faf9f7] transition-colors duration-300 hover:bg-[#7d4f38]">
                이 기기로 상담 신청하기
              </ConsultCtaButton>
              <Link
                href={`/compare?a=${device.slug}`}
                className="py-3 text-base text-[#5a5a5a] underline decoration-[#9a6347] underline-offset-4 hover:text-[#1a1a1a]"
              >
                다른 기기와 비교
              </Link>
            </div>
          </MotionSection>
        </MotionItem>
      </MotionStagger>

      <section className="mt-16">
        <h2 className="font-serif text-2xl text-[#1a1a1a]">사양</h2>
        <dl className="mt-6 border-t border-[#e5e0d8]">
          {specRows.map(({ label, value }) => (
            <div key={label} className="grid grid-cols-[6rem_1fr] gap-4 border-b border-[#e5e0d8] py-4 text-base leading-7 md:grid-cols-[10rem_1fr]">
              <dt className="font-medium text-[#1a1a1a]">{label}</dt>
              <dd className="text-[#5a5a5a]">{value}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-4 text-sm leading-6 text-[#6b6b6b]">
          제조사와 통신사가 공개한 사양입니다. 색상과 용량은 재고에 따라 고를 수 없을 수도 있습니다.
        </p>
      </section>

      {device.sourcePage !== '#' ? (
        <a href={device.sourcePage} target="_blank" rel="noreferrer" className="mt-6 self-start text-base text-[#5a5a5a] underline decoration-[#9a6347] underline-offset-4">
          공식 페이지에서 보기
        </a>
      ) : null}

      <section className="mt-16 border-t border-[#e5e0d8] pt-12">
        <h2 className="font-serif text-2xl text-[#1a1a1a]">비슷한 기기</h2>
        <ul className="mt-6 grid gap-6 sm:grid-cols-3 md:gap-10">
          {getRelatedDevices(device).map((related) => (
            <li key={related.slug}>
              <Link href={`/devices/${related.slug}`} className="group flex items-center gap-4 sm:block">
                <DevicePhoto device={related} sizes="(min-width: 640px) 30vw, 112px" className="aspect-[16/10] w-28 shrink-0 sm:w-full" />
                <div className="sm:mt-4">
                  <p className="font-serif text-lg lining-nums text-[#1a1a1a] underline-offset-4 group-hover:underline">{related.name}</p>
                  <p className="mt-1 text-sm leading-6 text-[#9a6347]">{related.highlight}</p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <SupportPromoNote className="mt-12" />
    </main>
  );
}
