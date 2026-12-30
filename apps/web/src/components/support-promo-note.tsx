export function SupportPromoNote({ className = '' }: { className?: string }) {
  return (
    <p className={`text-sm leading-6 text-[#6b6b6b] ${className}`.trim()}>
      가격과 지원금, 개통 조건은 기기와 요금제, 통신사, 가입 유형에 따라 다르고 날마다 바뀔 수 있습니다.
    </p>
  );
}
