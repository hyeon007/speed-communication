import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { test } from 'node:test';
import { allDevices, findDevice, getRelatedDevices, getSpecRows } from '../src/lib/device-catalog.ts';

test('every device has a unique address, an existing photo and spec values', () => {
  assert.equal(new Set(allDevices.map(({ slug }) => slug)).size, allDevices.length);
  for (const device of allDevices) {
    assert.ok(existsSync(new URL(`../public${device.imageUrl}`, import.meta.url)), `${device.name} photo`);
    assert.match(device.specs.weight, /^\d{3}g$/, device.name);
    assert.match(device.specs.battery, /mAh$|시간$/, device.name);
    assert.match(device.specs.display, /형/, device.name);
  }
});

test('spec rows line up between devices so they can be compared', () => {
  const labels = getSpecRows(allDevices[0]).map(({ label }) => label);
  for (const device of allDevices) {
    assert.deepEqual(getSpecRows(device).map(({ label }) => label), labels);
  }
});

test('related devices come from the same maker and leave out the device itself', () => {
  const related = getRelatedDevices(findDevice('galaxy-s26-ultra'));
  assert.equal(related.length, 3);
  assert.ok(related.every(({ name }) => name.startsWith('Galaxy') && name !== 'Galaxy S26 Ultra'));
});

test('two device names fit in the consultation form', () => {
  const longest = allDevices.map(({ name }) => name).sort((a, b) => b.length - a.length);
  assert.ok(`${longest[0]}, ${longest[1]}`.length <= 80);
});
