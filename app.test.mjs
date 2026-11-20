import assert from 'node:assert/strict';
import { transmitted } from './app.mjs';
assert.equal(transmitted(100, 0), 100);
assert.ok(transmitted(100, 90) < 1e-10);
assert.equal(transmitted(60, 180), 60);
assert.ok(Math.abs(transmitted(50, 45) - 25) < 1e-10);
