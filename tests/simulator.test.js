import assert from "node:assert/strict";
import test from "node:test";
import { createTelemetrySample, formatTelemetry } from "../simulation/src/simulator.js";

test("createTelemetrySample returns realistic ranges", () => {
  const sample = createTelemetrySample(12, "motorway");
  assert.ok(sample.speedKph >= 0 && sample.speedKph <= 170);
  assert.ok(sample.rpm >= 700 && sample.rpm <= 7000);
  assert.ok(sample.coolantC >= 60 && sample.coolantC <= 120);
  assert.ok(sample.oilTempC >= 50 && sample.oilTempC <= 130);
  assert.ok(sample.throttlePct >= 0 && sample.throttlePct <= 100);
  assert.ok(sample.engineLoadPct >= 0 && sample.engineLoadPct <= 100);
  assert.ok(sample.fuelPct >= 0 && sample.fuelPct <= 100);
});

test("warning mode creates low battery demo values", () => {
  const sample = createTelemetrySample(5, "warning");
  assert.ok(sample.batteryV < 12);
});

test("formatTelemetry prepares values for the UI", () => {
  const formatted = formatTelemetry({
    speedKph: 42.4,
    rpm: 2650.8,
    coolantC: 88.2,
    oilTempC: 94.7,
    fuelPct: 61.2,
    batteryV: 13.76
  });
  assert.deepEqual(formatted, {
    speed: 42,
    rpm: 2651,
    coolant: 88,
    oil: 95,
    fuel: 61,
    battery: "13.8"
  });
});
