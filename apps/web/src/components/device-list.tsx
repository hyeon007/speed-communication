'use client';

import Link from 'next/link';
import { useState } from 'react';
import { ConsultCtaButton } from '@/components/consult-cta-button';
import { DevicePhoto } from '@/components/device-photo';
import { MotionItem, MotionStagger } from '@/components/motion-presets';
import { appleDevices, galaxyDevices, type Device, type DeviceKind } from '@/lib/device-catalog';

const FILTERS: { value: DeviceKind | 'all'; label: string }[] = [
  { value: 'all', label: '전체' },
  { value: 'fold', label: '접는 폰' },
  { value: 'budget', label: '실속형' },
];

const BRANDS = [
  { id: 'iphone', title: 'Apple iPhone', devices: appleDevices },
  { id: 'galaxy', title: 'Samsung Galaxy', devices: galaxyDevices },
];

function DeviceCard({ device }: { device: Device }) {
  return (
    <MotionItem className="flex flex-col border-t border-[#e5e0d8] pt-5 md:pt-8">
      <Link href={`/devices/${device.slug}`} className="group block">
        <DevicePhoto
          device={device}
          sizes="(min-width: 1024px) 320px, 50vw"
          className="aspect-[16/10]"
        />
        <h3 className="mt-4 font-serif text-xl text-[#1a1a1a] underline-offset-4 group-hover:underline md:mt-5 md:text-2xl">
          {device.name}
        </h3>
      </Link>
      <p className="mt-1 text-sm leading-6 text-[#9a6347] md:mt-2 md:text-base">{device.highlight}</p>
      <p className="mt-2 text-sm leading-6 text-[#5a5a5a]">
        {device.specs.display.replace(/, 최대 \d+Hz$/, '')}
        <br />
        {device.specs.weight}
      </p>
      <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-1 pt-5">
        <ConsultCtaButton
          interestDevice={device.name}
          className="bg-[#9a6347] px-5 py-3 text-base text-[#faf9f7] transition-colors duration-300 hover:bg-[#7d4f38]"
        >
          상담 신청
        </ConsultCtaButton>
        <Link href={`/compare?a=${device.slug}`} className="gallery-link py-2 text-base text-[#5a5a5a]">
          비교하기
        </Link>
      </div>
    </MotionItem>
  );
}

export function DeviceList() {
  const [filter, setFilter] = useState<DeviceKind | 'all'>('all');
  const brands = BRANDS.map((brand) => ({
    ...brand,
    devices: brand.devices.filter((device) => filter === 'all' || device.kinds?.includes(filter)),
  }));

  return (
    <>
      <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
        <div role="group" aria-label="기기 종류" className="flex gap-2">
          {FILTERS.map(({ value, label }) => (
            <button
              key={value}
              type="button"
              aria-pressed={filter === value}
              onClick={() => setFilter(value)}
              className="border border-[#c9c4bc] px-4 py-2.5 text-base text-[#5a5a5a] transition-colors duration-300 hover:text-[#1a1a1a] aria-pressed:border-[#1a1a1a] aria-pressed:bg-[#1a1a1a] aria-pressed:text-[#faf9f7]"
            >
              {label}
            </button>
          ))}
        </div>
        <div className="flex gap-6 text-base text-[#9a6347] underline underline-offset-4">
          {brands.map(({ id }) => (
            <a key={id} href={`#${id}`} className="py-1">
              {id === 'iphone' ? 'iPhone로 이동' : 'Galaxy로 이동'}
            </a>
          ))}
        </div>
      </div>

      {brands.map(({ id, title, devices }) => (
        <section key={id} id={id} className="mt-16 scroll-mt-32 md:mt-20">
          <h2 className="font-serif text-2xl text-[#1a1a1a] md:text-3xl">{title}</h2>
          {/* A new key replays the reveal, so cards added by a filter change are shown too. */}
          <MotionStagger
            key={filter}
            className="mt-8 grid grid-cols-2 gap-x-4 gap-y-10 md:gap-x-10 md:gap-y-14 lg:grid-cols-3"
          >
            {devices.map((device) => (
              <DeviceCard key={device.slug} device={device} />
            ))}
          </MotionStagger>
        </section>
      ))}
    </>
  );
}
