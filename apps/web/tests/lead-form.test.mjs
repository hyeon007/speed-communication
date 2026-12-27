import assert from 'node:assert/strict';
import { test } from 'node:test';
import { getLeadFormErrors, initialLeadForm } from '../src/lib/lead-form.ts';
import { validateLead } from '../src/lib/lead.ts';

const complete = {
  ...initialLeadForm,
  name: '홍길동',
  phone: '010-1234-5678',
  interestDevice: 'Galaxy S26',
  consultationType: 'device_change',
  preferredCarrier: 'KT',
  contactTime: '오후 7시',
};

test('a complete form has no errors and passes the server check', () => {
  assert.deepEqual(getLeadFormErrors(complete), {});
  assert.equal(validateLead(complete).ok, true);
});

test('an empty form names every missing field in display order', () => {
  assert.deepEqual(Object.keys(getLeadFormErrors(initialLeadForm)), [
    'name',
    'phone',
    'interestDevice',
    'consultationType',
    'preferredCarrier',
    'contactTime',
  ]);
});

test('only the wrong field is reported', () => {
  assert.deepEqual(Object.keys(getLeadFormErrors({ ...complete, phone: '02-123-4567' })), ['phone']);
  assert.deepEqual(Object.keys(getLeadFormErrors({ ...complete, name: ' 홍 ' })), ['name']);
});

test('values too long for the server are caught before sending', () => {
  assert.deepEqual(Object.keys(getLeadFormErrors({ ...complete, contactTime: '가'.repeat(41) })), ['contactTime']);
});
