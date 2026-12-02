import assert from 'node:assert/strict';
import test from 'node:test';

import { roles } from '../lib/portfolio.ts';

const flatten = (role) => role.bullets.map((bullet) => `${bullet.lead} ${bullet.text}`).join(' ');

test('experience content reflects the current resume', () => {
  assert.deepEqual(roles.map((role) => role.bullets.length), [4, 4, 2]);
  assert.match(flatten(roles[0]), /200\+ environments/);
  assert.match(flatten(roles[0]), /in-house AI platform/);
  assert.match(flatten(roles[1]), /500\+ suppression filters\. Built with KVP logic and regex/);
});

test('every bullet has a bold lead-in and detail text', () => {
  for (const role of roles) {
    for (const bullet of role.bullets) {
      assert.ok(bullet.lead.endsWith('.'), `lead should end with a period: ${bullet.lead}`);
      assert.ok(bullet.text.length > 0);
    }
  }
});
