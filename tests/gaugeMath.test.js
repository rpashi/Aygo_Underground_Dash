import assert from "node:assert/strict";
import test from "node:test";
import { clamp, normalize, smoothValue, valueToAngle, warningLevel } from "../simulation/src/gaugeMath.js";

test("clamp keeps values inside limits", () => {
  assert.equal(clamp(4, 0, 10), 4);
  assert.equal(clamp(-4, 0, 10), 0);
  assert.equal(clamp(40, 0, 10), 10);
});

test("normalize converts a value into a 0 to 1 range", () => {
  assert.equal(normalize(50, 0, 100), 0.5);
  assert.equal(normalize(150, 0, 100), 1);
});

test("valueToAngle maps low and high values to different angles", () => {
  const low = valueToAngle(0, 0, 100, 135, 270);
  const high = valueToAngle(100, 0, 100, 135, 270);
  assert.ok(high > low);
});

test("smoothValue moves partway toward the target", () => {
  assert.equal(smoothValue(0, 100, 0.25), 25);
  assert.equal(smoothValue(0, 100, 2), 100);
});

test("warningLevel catches high coolant and low battery", () => {
  assert.equal(warningLevel({ coolantC: 90, batteryV: 13.5 }), "normal");
  assert.equal(warningLevel({ coolantC: 100, batteryV: 13.5 }), "warning");
  assert.equal(warningLevel({ coolantC: 110, batteryV: 13.5 }), "danger");
  assert.equal(warningLevel({ coolantC: 90, batteryV: 11.6 }), "danger");
});
