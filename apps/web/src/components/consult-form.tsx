'use client';

import Link from 'next/link';
import { type FormEvent, type ReactNode, useId, useRef, useState } from 'react';
import { TURNSTILE_SITE_KEY, TurnstileWidget } from '@/components/turnstile-widget';
import { getLeadFormErrors, initialLeadForm, type LeadFormErrors, type LeadFormField } from '@/lib/lead-form';

const CONSULTATION_OPTIONS = [
  ['number_transfer', '번호이동'],
  ['device_change', '기기변경'],
  ['new_subscription', '신규가입'],
  ['undecided', '상담 후 결정'],
];

const CARRIER_OPTIONS = [
  ['SKT', 'SKT'],
  ['KT', 'KT'],
  ['LGU+', 'LG U+'],
  ['MVNO', '알뜰폰'],
  ['undecided', '상담 후 결정'],
];

const CONTROL_CLASS =
  'mt-2 w-full rounded-xl border border-[#c9c4bc] bg-white px-4 py-3 text-base text-[#1a1a1a] outline-none ring-[#9a6347] placeholder:text-[#6b6b6b] focus:ring aria-invalid:border-rose-700';

// The submit button disappears on success, so move focus to the confirmation.
function focusOnMount(element: HTMLElement | null) {
  element?.focus();
}

type ConsultFormProps = {
  defaultInterestDevice?: string;
  // 'modal' scrolls the fields and keeps the submit button in view.
  layout: 'page' | 'modal';
};

export function ConsultForm({ defaultInterestDevice = '', layout }: ConsultFormProps) {
  const [form, setForm] = useState({ ...initialLeadForm, interestDevice: defaultInterestDevice });
  const [errors, setErrors] = useState<LeadFormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [receivedMessage, setReceivedMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [turnstileToken, setTurnstileToken] = useState<string | null>(null);
  const [turnstileResetKey, setTurnstileResetKey] = useState(0);
  const formRef = useRef<HTMLFormElement | null>(null);
  const idPrefix = useId();
  const isModal = layout === 'modal';

  function updateField(field: keyof typeof form, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (field !== 'website') {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isSubmitting) {
      return;
    }

    setErrorMessage(null);
    const nextErrors = getLeadFormErrors(form);
    setErrors(nextErrors);
    const firstInvalid = Object.keys(nextErrors)[0];
    if (firstInvalid) {
      formRef.current?.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
      return;
    }
    if (TURNSTILE_SITE_KEY && turnstileToken === null) {
      setErrorMessage('자동 입력 방지 확인이 아직 끝나지 않았습니다. 위의 확인 상자를 완료한 뒤 다시 눌러주세요.');
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch('/api/v1/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, turnstileToken }),
      });
      const payload = (await response.json()) as { message?: string };
      if (!response.ok) {
        setErrorMessage(payload.message ?? '상담 신청 접수 중 오류가 발생했습니다.');
        return;
      }
      setReceivedMessage(payload.message ?? '상담 신청이 접수되었습니다.');
    } catch {
      setErrorMessage('네트워크 오류로 신청이 실패했습니다. 잠시 후 다시 시도해주세요.');
    } finally {
      setIsSubmitting(false);
      setTurnstileResetKey((key) => key + 1);
    }
  }

  function controlProps(field: LeadFormField) {
    return {
      id: `${idPrefix}-${field}`,
      name: field,
      value: form[field],
      onChange: (event: { target: { value: string } }) => updateField(field, event.target.value),
      'aria-invalid': errors[field] ? true : undefined,
      'aria-describedby': errors[field] ? `${idPrefix}-${field}-error` : undefined,
      className: CONTROL_CLASS,
      required: true,
    };
  }

  function renderField(field: LeadFormField, label: string, control: ReactNode) {
    return (
      <div>
        <label htmlFor={`${idPrefix}-${field}`} className="block text-base text-[#5a5a5a]">
          {label}
        </label>
        {control}
        {errors[field] ? (
          <p id={`${idPrefix}-${field}-error`} className="mt-2 text-sm leading-5 text-rose-700">
            {errors[field]}
          </p>
        ) : null}
      </div>
    );
  }

  if (receivedMessage) {
    return (
      <div
        role="status"
        tabIndex={-1}
        ref={focusOnMount}
        className={`outline-none ${isModal ? 'px-6 py-10' : 'mt-12 border-t border-[#e5e0d8] pt-10'}`}
      >
        <p className="font-serif text-2xl text-[#1a1a1a]">{receivedMessage}</p>
        <p className="mt-4 text-base leading-7 text-[#5a5a5a]">
          남겨주신 연락 가능 시간을 참고해 24시간 내 연락드리겠습니다.
        </p>
      </div>
    );
  }

  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit}
      noValidate
      className={isModal ? 'flex min-h-0 flex-1 flex-col' : 'mt-12 border-t border-[#e5e0d8] pt-8'}
    >
      {/* Honeypot: hidden from people, filled in by bots. */}
      <input
        type="text"
        name="website"
        value={form.website}
        onChange={(event) => updateField('website', event.target.value)}
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
      />

      <div className={isModal ? 'min-h-0 flex-1 space-y-5 overflow-y-auto px-6 py-6' : 'space-y-5'}>
        {isModal ? (
          <p className="text-base leading-7 text-[#5a5a5a]">
            24시간 안에 연락드립니다. 가격과 지원금은 가입 조건을 여쭤본 뒤 그날 기준으로 알려드립니다.
          </p>
        ) : null}

        {renderField('name', '이름', <input {...controlProps('name')} autoComplete="name" placeholder="홍길동" />)}
        {renderField(
          'phone',
          '연락처',
          <input {...controlProps('phone')} type="tel" autoComplete="tel-national" placeholder="01012345678" />,
        )}
        {renderField(
          'interestDevice',
          '관심 기기',
          <input {...controlProps('interestDevice')} autoComplete="off" placeholder="예: iPhone 18 Pro, 미정" />,
        )}

        <div className="grid gap-5 sm:grid-cols-2">
          {renderField(
            'consultationType',
            '가입 유형',
            <select {...controlProps('consultationType')}>
              <option value="">선택하세요</option>
              {CONSULTATION_OPTIONS.map(([value, label]) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </select>,
          )}
          {renderField(
            'preferredCarrier',
            '희망 통신사',
            <select {...controlProps('preferredCarrier')}>
              <option value="">선택하세요</option>
              {CARRIER_OPTIONS.map(([value, label]) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </select>,
          )}
        </div>

        {renderField(
          'contactTime',
          '연락 가능 시간',
          <input {...controlProps('contactTime')} autoComplete="off" placeholder="예: 오후 7시 이후" />,
        )}

        <TurnstileWidget onTokenChange={setTurnstileToken} resetKey={turnstileResetKey} />
      </div>

      <div className={isModal ? 'border-t border-[#e5e0d8] px-6 py-4' : 'mt-8'}>
        {errorMessage ? (
          <p role="alert" className="mb-4 rounded-xl border border-rose-400/40 bg-rose-50 px-4 py-3 text-base text-rose-700">
            {errorMessage}
          </p>
        ) : null}
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-[#9a6347] px-5 py-4 text-base text-[#faf9f7] transition-colors duration-300 hover:bg-[#7d4f38] disabled:cursor-wait disabled:opacity-70"
        >
          {isSubmitting ? '접수 중...' : '상담 신청하기'}
        </button>
        <p className="mt-3 text-sm leading-5 text-[#6b6b6b]">
          남겨주신 정보는 상담 연락에만 사용합니다.{' '}
          <Link href="/privacy" target="_blank" className="underline underline-offset-2">
            개인정보처리방침 보기
          </Link>
        </p>
      </div>
    </form>
  );
}
