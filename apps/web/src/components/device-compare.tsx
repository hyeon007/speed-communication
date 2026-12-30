'use client';

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { ConsultCtaButton } from '@/components/consult-cta-button';
import { DevicePhoto } from '@/components/device-photo';
import { appleDevices, findDevice, galaxyDevices, getSpecRows, type Device } from '@/lib/device-catalog';

const DEFAULT_IPHONE = 'iphone-18-pro';
const DEFAULT_GALAXY = 'galaxy-s26-ultra';

type Side = 'a' | 'b';

function DeviceSelect({ label, value, onChange }: { label: string; value: string; onChange: (slug: string) => void }) {
  return (
    <select
      aria-label={label}
      value={value}
      onChange={(event) => onChange(event.target.value)}
      className="w-full border border-[#c9c4bc] bg-white px-2 py-3 text-base text-[#1a1a1a] outline-none ring-[#9a6347] focus:ring md:px-4"
    >
      {[
        { title: 'iPhone', devices: appleDevices },
        { title: 'Galaxy', devices: galaxyDevices },
      ].map(({ title, devices }) => (
        <optgroup key={title} label={title}>
          {devices.map(({ slug, name }) => (
            <option key={slug} value={slug}>
              {name}
            </option>
          ))}
        </optgroup>
      ))}
    </select>
  );
}

function CompareView({ a, b, onChange }: { a: Device; b: Device; onChange: (side: Side, slug: string) => void }) {
  const rowsB = getSpecRows(b);
  const rows = getSpecRows(a).map((row, index) => ({ label: row.label, a: row.value, b: rowsB[index].value }));
  const sides = [
    { side: 'a' as const, device: a, label: '첫 번째 기기' },
    { side: 'b' as const, device: b, label: '두 번째 기기' },
  ];

  return (
    <>
      <div className="mt-12 grid grid-cols-2 gap-4 md:gap-12">
        {sides.map(({ side, device, label }) => (
          <div key={side}>
            <DeviceSelect label={label} value={device.slug} onChange={(slug) => onChange(side, slug)} />
            <DevicePhoto device={device} sizes="(min-width: 768px) 500px, 50vw" className="mt-4 aspect-[16/10]" />
            <p className="mt-3 text-sm leading-6 text-[#9a6347] md:text-base">{device.highlight}</p>
            <Link
              href={`/devices/${device.slug}`}
              className="mt-1 inline-block py-1 text-sm text-[#5a5a5a] underline decoration-[#9a6347] underline-offset-4 md:text-base"
            >
              자세히 보기
            </Link>
          </div>
        ))}
      </div>

      <table className="mt-10 w-full table-fixed border-collapse border-t border-[#e5e0d8] text-left">
        <caption className="sr-only">
          {a.name}, {b.name} 사양 비교
        </caption>
        <thead>
          <tr className="border-b border-[#e5e0d8] align-top text-base text-[#1a1a1a]">
            <th scope="col" className="w-20 py-4 pr-3 md:w-40">
              <span className="sr-only">항목</span>
            </th>
            <th scope="col" className="py-4 pr-3 font-medium">{a.name}</th>
            <th scope="col" className="py-4 font-medium">{b.name}</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.label} className="border-b border-[#e5e0d8] align-top text-sm leading-6 text-[#5a5a5a] md:text-base md:leading-7">
              <th scope="row" className="py-4 pr-3 font-medium text-[#1a1a1a]">{row.label}</th>
              <td className="py-4 pr-3">{row.a ?? '상담 때 확인'}</td>
              <td className="py-4">{row.b ?? '상담 때 확인'}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="mt-4 text-sm leading-6 text-[#6b6b6b]">
        제조사와 통신사가 공개한 사양입니다. 애플은 배터리 용량 대신 동영상 재생 시간을 공개해서 갤럭시와 바로 견주기
        어렵습니다.
      </p>

      <ConsultCtaButton
        interestDevice={a === b ? a.name : `${a.name}, ${b.name}`}
        className="mt-10 self-start bg-[#9a6347] px-7 py-3.5 text-base text-[#faf9f7] transition-colors duration-300 hover:bg-[#7d4f38]"
      >
        {a === b ? '이 기기로 상담 신청하기' : '두 기기로 상담 신청하기'}
      </ConsultCtaButton>
    </>
  );
}

// Shown in the prerendered page, before the address is read.
export function DeviceCompareFallback() {
  return <CompareView a={findDevice(DEFAULT_IPHONE)!} b={findDevice(DEFAULT_GALAXY)!} onChange={() => {}} />;
}

export function DeviceCompare() {
  const params = useSearchParams();
  const a = findDevice(params.get('a') ?? '') ?? findDevice(DEFAULT_IPHONE)!;
  // Coming from a single device, line it up against the other maker's flagship.
  const b =
    findDevice(params.get('b') ?? '') ?? findDevice(appleDevices.includes(a) ? DEFAULT_GALAXY : DEFAULT_IPHONE)!;

  function handleChange(side: Side, slug: string) {
    const next = new URLSearchParams({ a: a.slug, b: b.slug, [side]: slug });
    // Keeps the choice in the address so it can be shared, without loading the page again.
    window.history.replaceState(null, '', `?${next}`);
  }

  return <CompareView a={a} b={b} onChange={handleChange} />;
}
