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



/* Claude-generated output in response to Lab 3
const test = require('node:test');
const assert = require('node:assert/strict');
const { findClashes } = require('../src/findClashes');

// Times are minutes since midnight: 540 = 09:00.
const session = (id, start, end, room = 'R1') => ({ id, room, start, end });

test('no sessions gives an empty list', () => {
  assert.deepEqual(findClashes([]), []);
});

test('two overlapping sessions in the same room give exactly one pair', () => {
  const a = session('A', 540, 600);
  const b = session('B', 570, 630);
  assert.deepEqual(findClashes([a, b]), [[a, b]]);
});

test('back-to-back sessions give no pair', () => {
  const a = session('A', 540, 600);
  const b = session('B', 600, 660);
  assert.deepEqual(findClashes([a, b]), []);
});

test('each clashing pair appears only once', () => {
  const a = session('A', 540, 600);
  const b = session('B', 550, 610);
  const c = session('C', 560, 620);
  assert.deepEqual(findClashes([a, b, c]), [[a, b], [a, c], [b, c]]);
});
*/