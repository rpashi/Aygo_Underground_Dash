export function clamp(value, min, max) {
  if (Number.isNaN(value)) {
    return min;
  }
  return Math.min(Math.max(value, min), max);
}

export function normalize(value, min, max) {
  if (max <= min) {
    throw new Error("max must be greater than min");
  }
  return clamp((value - min) / (max - min), 0, 1);
}

export function valueToAngle(value, min, max, startDeg, sweepDeg) {
  const ratio = normalize(value, min, max);
  return degreesToRadians(startDeg + ratio * sweepDeg);
}

export function degreesToRadians(degrees) {
  return (degrees * Math.PI) / 180;
}

export function smoothValue(current, target, factor) {
  const safeFactor = clamp(factor, 0, 1);
  return current + (target - current) * safeFactor;
}

export function warningLevel(telemetry) {
  if (telemetry.coolantC >= 105 || telemetry.batteryV < 11.8) {
    return "danger";
  }
  if (telemetry.coolantC >= 98 || telemetry.batteryV < 12.2) {
    return "warning";
  }
  return "normal";
}
