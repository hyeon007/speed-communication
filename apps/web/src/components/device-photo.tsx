import Image from 'next/image';
import type { Device } from '@/lib/device-catalog';

type DevicePhotoProps = { device: Device; sizes: string; className?: string; priority?: boolean };

export function DevicePhoto({ device, sizes, className = '', priority }: DevicePhotoProps) {
  return (
    <div className={`relative overflow-hidden border border-[#e5e0d8] bg-[#f5f3f0] ${className}`.trim()}>
      {device.imageUrl ? (
        <Image
          src={device.imageUrl}
          alt={device.name}
          fill
          sizes={sizes}
          priority={priority}
          className={`object-cover ${device.imagePosition === 'top' ? 'object-top' : ''}`.trim()}
        />
      ) : (
        <p className="flex size-full items-center justify-center px-6 text-center text-sm text-[#6b6b6b]">이미지 준비 중</p>
      )}
    </div>
  );
}
