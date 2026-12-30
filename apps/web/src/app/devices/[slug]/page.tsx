import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ConsultCtaButton } from '@/components/consult-cta-button';
import { MotionItem, MotionSection, MotionStagger } from '@/components/motion-presets';
import { SupportPromoNote } from '@/components/support-promo-note';
import { allDevices, findDevice } from '@/lib/device-catalog';
import { pageMetadata } from '@/lib/seo';

function DetailList({ title, items }: { title: string; items: string[] }) {
  return (
    <section className="border-t border-[#e5e0d8] pt-6">
      <h2 className="font-serif text-xl text-[#1a1a1a]">{title}</h2>
      <p className="mt-3 text-sm leading-7 text-[#5a5a5a]">{items.join(', ')}</p>
    </section>
  );
}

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
    title: `${device.name} 상담`,
    description: `${device.name} (${device.highlight}) 개통 상담. 통신사와 가입 유형을 확인하고 그날 기준 지원금을 알려드립니다.`,
    path: `/devices/${slug}`,
  });
}

export default async function DeviceDetailPage({ params }: DeviceDetailPageProps) {
  const { slug } = await params;
  const device = findDevice(slug);

  if (!device) {
    notFound();
  }

  const hasOptions = Boolean(device.colors?.length || device.storageOptions?.length);

  return (
    <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col px-6 pb-24 pt-12 md:px-12 md:pt-16">
      <Link href="/devices" className="self-start text-sm text-[#9a6347] underline underline-offset-4">기기 라인업으로 돌아가기</Link>
      <MotionStagger className="mt-8 grid gap-12 lg:grid-cols-[1.1fr_0.9fr]" delayChildren={0.08}>
        <MotionItem>
          <div className="relative aspect-[4/3] overflow-hidden border border-[#e5e0d8] bg-[#f5f3f0]">
            {device.imageUrl ? (
              <Image src={device.imageUrl} alt={device.name} fill sizes="(min-width: 1024px) 52vw, 90vw" className="object-cover" />
            ) : (
              <div className="flex size-full items-center justify-center px-6 text-center text-sm text-[#6b6b6b]">이미지 준비 중</div>
            )}
          </div>
        </MotionItem>
        <MotionItem>
          <MotionSection delay={0.04}>
            <h1 className="font-serif text-4xl font-normal leading-tight text-[#1a1a1a] md:text-5xl">{device.name}</h1>
            <p className="mt-5 text-sm leading-7 text-[#9a6347]">{device.highlight}</p>
            <p className="mt-6 text-sm leading-8 text-[#5a5a5a]">
              {device.description ??
                (hasOptions
                  ? '출고가와 지원금, 월 납부금은 통신사와 가입 유형을 여쭤본 뒤 그날 기준으로 알려드립니다.'
                  : '고를 수 있는 색상과 용량은 재고를 확인하고 알려드립니다. 출고가와 지원금, 월 납부금은 통신사와 가입 유형을 여쭤본 뒤 그날 기준으로 알려드립니다.')}
            </p>
            <div className="mt-8">
              <ConsultCtaButton interestDevice={device.name} className="inline-flex bg-[#9a6347] px-7 py-3.5 text-sm text-[#faf9f7] transition-colors duration-300 hover:bg-[#7d4f38]">
                이 기기로 상담 신청하기
              </ConsultCtaButton>
            </div>
          </MotionSection>
        </MotionItem>
      </MotionStagger>

      {hasOptions ? (
        <div className="mt-16 grid gap-10 md:grid-cols-2">
          {device.colors?.length ? <DetailList title="색상" items={device.colors} /> : null}
          {device.storageOptions?.length ? <DetailList title="용량" items={device.storageOptions} /> : null}
        </div>
      ) : null}

      {device.sourcePage !== '#' ? (
        <a href={device.sourcePage} target="_blank" rel="noreferrer" className="mt-12 self-start text-sm text-[#5a5a5a] underline decoration-[#9a6347] underline-offset-4">
          제조사 페이지에서 사양 보기
        </a>
      ) : null}
      <SupportPromoNote className="mt-8" />
    </main>
  );
}
