// Client-side checks for the consultation form. Limits mirror validateLead in lead.ts so a
// customer sees which field to fix before anything is sent.

import { PHONE_PATTERN } from './lead.ts';

export type LeadForm = {
  name: string;
  phone: string;
  interestDevice: string;
  consultationType: string;
  preferredCarrier: string;
  contactTime: string;
  // Honeypot, see HONEYPOT_FIELD in lead.ts.
  website: string;
};

export type LeadFormField = Exclude<keyof LeadForm, 'website'>;
export type LeadFormErrors = Partial<Record<LeadFormField, string>>;

export const initialLeadForm: LeadForm = {
  name: '',
  phone: '',
  interestDevice: '',
  consultationType: '',
  preferredCarrier: '',
  contactTime: '',
  website: '',
};

function hasLength(value: string, min: number, max: number): boolean {
  const { length } = value.trim();
  return length >= min && length <= max;
}

// Keys are added in display order so the first one is the field to focus.
export function getLeadFormErrors(form: LeadForm): LeadFormErrors {
  const errors: LeadFormErrors = {};
  if (!hasLength(form.name, 2, 40)) {
    errors.name = '이름을 2자 이상 입력해주세요.';
  }
  if (!PHONE_PATTERN.test(form.phone.trim())) {
    errors.phone = '휴대폰 번호를 확인해주세요. 예: 01012345678';
  }
  if (!hasLength(form.interestDevice, 2, 80)) {
    errors.interestDevice = '관심 기기를 입력해주세요. 정하지 않았다면 "미정"이라고 적어주세요.';
  }
  if (!form.consultationType) {
    errors.consultationType = '가입 유형을 선택해주세요.';
  }
  if (!form.preferredCarrier) {
    errors.preferredCarrier = '희망 통신사를 선택해주세요.';
  }
  if (!hasLength(form.contactTime, 2, 40)) {
    errors.contactTime = '연락 가능한 시간을 2~40자로 입력해주세요. 예: 오후 7시 이후';
  }
  return errors;
}
