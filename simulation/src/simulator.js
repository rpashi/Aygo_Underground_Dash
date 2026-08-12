import { clamp } from "./gaugeMath.js";

const scenarioProfiles = {
  normal: { speedBase: 58, speedAmp: 18, rpmBase: 2300, rpmAmp: 650, coolantBase: 88, oilBase: 92, loadBase: 38 },
  urban: { speedBase: 32, speedAmp: 24, rpmBase: 1700, rpmAmp: 900, coolantBase: 90, oilBase: 94, loadBase: 44 },
  motorway: { speedBase: 104, speedAmp: 10, rpmBase: 3100, rpmAmp: 380, coolantBase: 91, oilBase: 99, loadBase: 48 },
  warning: { speedBase: 44, speedAmp: 12, rpmBase: 2400, rpmAmp: 500, coolantBase: 106, oilBase: 118, loadBase: 62 }
};

export function createTelemetrySample(seconds, scenario = "normal") {
  const profile = scenarioProfiles[scenario] ?? scenarioProfiles.normal;
  const speedWave = Math.sin(seconds * 0.7);
  const rpmWave = Math.sin(seconds * 1.3 + 0.4);
  const heatWave = Math.sin(seconds * 0.12);

  const speedKph = clamp(profile.speedBase + speedWave * profile.speedAmp, 0, 170);
  const rpm = clamp(profile.rpmBase + rpmWave * profile.rpmAmp + speedWave * 160, 700, 7000);
  const coolantC = clamp(profile.coolantBase + heatWave * 3, 60, 120);
  const oilTempC = clamp(profile.oilBase + Math.sin(seconds * 0.1 + 0.8) * 4, 50, 130);
  const batteryV = scenario === "warning" ? 11.7 + Math.sin(seconds * 0.5) * 0.1 : 13.8 + Math.sin(seconds * 0.4) * 0.15;
  const throttlePct = clamp(28 + Math.sin(seconds * 1.8) * 22, 0, 100);
  const engineLoadPct = clamp(profile.loadBase + throttlePct * 0.32 + Math.sin(seconds * 0.9) * 9, 0, 100);
  const fuelPct = clamp(66 - seconds * 0.012 + Math.sin(seconds * 0.05) * 2, 0, 100);
  const warnings = {
    oil: scenario === "warning" || oilTempC >= 120,
    coolant: coolantC >= 105,
    battery: batteryV < 12,
    checkEngine: scenario === "warning",
    abs: scenario === "warning" && Math.sin(seconds * 1.1) > 0,
    brake: scenario === "warning",
    seatbelt: scenario === "urban" && Math.sin(seconds * 0.8) > 0.45
  };

  return {
    speedKph,
    rpm,
    coolantC,
    oilTempC,
    batteryV,
    throttlePct,
    engineLoadPct,
    fuelPct,
    warnings
  };
}

export function formatTelemetry(sample) {
  return {
    speed: Math.round(sample.speedKph),
    rpm: Math.round(sample.rpm),
    coolant: Math.round(sample.coolantC),
    oil: Math.round(sample.oilTempC),
    fuel: Math.round(sample.fuelPct),
    battery: sample.batteryV.toFixed(1)
  };
}
