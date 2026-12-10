const { test } = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const { runInNewContext } = require('node:vm');
const { webcrypto, createHash } = require('node:crypto');

// Exercise the actual browser helpers without starting the UI or network.
const source = readFileSync(join(__dirname, '..', 'app.js'), 'utf8');
function section(start, end) {
  const from = source.indexOf(start);
  const to = source.indexOf(end, from);
  assert.ok(from >= 0 && to > from, `Missing source section: ${start}`);
  return source.slice(from, to);
}
const context = { crypto: webcrypto, TextEncoder };
runInNewContext(section('function stable(', 'function renderCapsule(') + '\n' +
  section('function normalize(', 'async function getBlock('), context);
const { stable, digest, normalize } = context;

const block = {
  number: '0x2a', timestamp: '0x65a00000', gasUsed: '0x10',
  gasLimit: '0x20', transactions: ['0xabc'], hash: '0x' + 'a'.repeat(64),
  stateRoot: '0x' + 'b'.repeat(64), receiptsRoot: '0x' + 'c'.repeat(64)
};

test('canonical serialization recursively sorts object keys', () => {
  assert.equal(stable({ z: [{ b: 2, a: 1 }], a: null }), '{"a":null,"z":[{"a":1,"b":2}]}');
});
test('SHA-256 matches independent Node crypto implementation', async () => {
  const expected = createHash('sha256').update('{"a":1,"b":2}').digest('hex');
  assert.equal(await digest({ b: 2, a: 1 }), expected);
});
test('digest is insensitive to key order and detects payload modification', async () => {
  const original = await digest({ block: 42, state: { value: 10 } });
  assert.equal(await digest({ state: { value: 10 }, block: 42 }), original);
  assert.notEqual(await digest({ block: 42, state: { value: 11 } }), original);
});
test('block normalization decodes hex quantities and derives utilization', () => {
  const state = normalize(block);
  assert.equal(state.block, 42);
  assert.equal(state.txCount, 1);
  assert.equal(state.gasUsed, 16);
  assert.equal(state.utilization, 50);
  assert.equal(state.timestamp, Number(block.timestamp) * 1000);
  assert.equal(state.hash, block.hash);
});
test('block normalization rejects malformed RPC data', () => {
  for (const patch of [{ hash: 'invalid' }, { number: 'invalid' }, { transactions: null }, { gasUsed: 'invalid' }]) {
    assert.throws(() => normalize({ ...block, ...patch }), /Invalid block response/);
  }
});
