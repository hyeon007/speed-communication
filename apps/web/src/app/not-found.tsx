import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = { title: '페이지를 찾을 수 없습니다' };

export default function NotFound() {
  return (
    <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col px-6 pb-24 pt-16 md:px-12">
      <h1 className="font-serif text-3xl leading-tight text-[#1a1a1a] md:text-4xl">페이지를 찾을 수 없습니다</h1>
      <p className="mt-6 text-base leading-7 text-[#5a5a5a]">주소가 바뀌었거나 더 이상 안내하지 않는 기기일 수 있습니다.</p>
      <div className="mt-10 flex flex-wrap gap-6 text-base text-[#9a6347] underline underline-offset-4">
        <Link href="/devices">기기 라인업 보기</Link>
        <Link href="/">홈으로 가기</Link>
      </div>
    </main>
  );
}
