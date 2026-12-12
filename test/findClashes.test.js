const test = require('node:test');
const assert = require('node:assert');
const { findClashes } = require('../src/findClashes');

const at = (room, day, startHour, endHour) =>
  ({ room, day, start: startHour * 60, end: endHour * 60 });

test('no sessions return an empty list', () => {
  assert.deepStrictEqual(findClashes([]), []);
});

test('overlapping sessions in the same room return exactly one pair', () => {
  const first = at('301', 'Mon', 9, 11);
  const second = at('301', 'Mon', 10, 12);

  assert.deepStrictEqual(findClashes([first, second]), [[first, second]]);
});

test('back-to-back sessions do not return a pair', () => {
  const first = at('301', 'Mon', 9, 10);
  const second = at('301', 'Mon', 10, 11);

  assert.deepStrictEqual(findClashes([first, second]), []);
});

test('each clashing pair is returned once, not in both directions', () => {
  const first = at('301', 'Mon', 9, 11);
  const second = at('301', 'Mon', 10, 12);
  const third = at('302', 'Mon', 9, 11);

  assert.deepStrictEqual(findClashes([first, second, third]), [[first, second]]);
});
