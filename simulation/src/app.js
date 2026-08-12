import { getTheme } from "./themes.js";
import { clamp, smoothValue } from "./gaugeMath.js";

const screens = {
  speed: document.querySelector("#speedCanvas")
};

const manualModeButton = document.querySelector("#manualModeButton");
const dynamicModeButton = document.querySelector("#dynamicModeButton");
const manualControls = document.querySelector("#manualControls");
const manualSpeedInput = document.querySelector("#manualSpeedInput");
const manualGearSelect = document.querySelector("#manualGearSelect");
const applyManualButton = document.querySelector("#applyManualButton");

const readouts = {
  speed: document.querySelector("#speedValue"),
  gear: document.querySelector("#gearValue")
};

const maxSpeedKph = 180;
const dynamicCycleSeconds = 36;

const state = {
  themeName: "neonBlue",
  mode: "manual",
  startedAtMs: undefined,
  target: {
    speedKph: 0,
    gear: "N"
  },
  displayed: {
    speedKph: 0,
    gear: "N"
  }
};

const visualAssets = {
  speedDialBase: loadImage("../grifin_v1.svg?v=v1-release")
};

// Needle calibration:
// The SVG artwork is the source of truth for the dial. These angles describe
// where the needle should point for the visible speed dots in that artwork.
// Degrees use the canvas convention: 0 = right, 90 = down, 180 = left.
const speedNeedleCalibration = [
  { speedKph: 0, angleDeg: 86.8 },
  { speedKph: 15, angleDeg: 110.5 },
  { speedKph: 30, angleDeg: 134.4 },
  { speedKph: 45, angleDeg: 155.2 },
  { speedKph: 60, angleDeg: 176.8 },
  { speedKph: 90, angleDeg: 223.9 },
  { speedKph: 120, angleDeg: 270 },
  { speedKph: 180, angleDeg: 315.6 }
];

manualModeButton.addEventListener("click", () => setMode("manual"));
dynamicModeButton.addEventListener("click", () => setMode("dynamic"));
applyManualButton.addEventListener("click", applyManualInput);
manualSpeedInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") applyManualInput();
});

function loadImage(src) {
  const image = new Image();
  image.src = src;
  return image;
}

function useScreen(screenName) {
  const canvas = screens[screenName];
  return {
    canvas,
    ctx: canvas.getContext("2d"),
    cx: canvas.width / 2,
    cy: canvas.height / 2
  };
}

function clearRoundScreen(surface, theme) {
  const { canvas, ctx, cx, cy } = surface;
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = theme.background;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  const vignette = ctx.createRadialGradient(cx, cy, canvas.width * 0.1, cx, cy, canvas.width * 0.56);
  vignette.addColorStop(0, "rgba(255,255,255,0.02)");
  vignette.addColorStop(0.74, "rgba(0,0,0,0.08)");
  vignette.addColorStop(1, "rgba(0,0,0,0.92)");
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, canvas.width, canvas.height);
}

function automaticGear(speedKph) {
  if (speedKph < 3) return "N";
  if (speedKph < 25) return "1";
  if (speedKph < 45) return "2";
  if (speedKph < 70) return "3";
  if (speedKph < 100) return "4";
  return "5";
}

function setMode(mode) {
  state.mode = mode;
  manualModeButton.classList.toggle("active", mode === "manual");
  dynamicModeButton.classList.toggle("active", mode === "dynamic");
  manualControls.hidden = mode !== "manual";
}

function applyManualInput() {
  const speed = clamp(Number(manualSpeedInput.value) || 0, 0, maxSpeedKph);
  state.target.speedKph = speed;
  state.target.gear = manualGearSelect.value;
  manualSpeedInput.value = String(Math.round(speed));
}

function dynamicTarget(seconds) {
  const phase = (seconds % dynamicCycleSeconds) / dynamicCycleSeconds;

  if (phase < 0.12) {
    return {
      speedKph: (1 - phase / 0.12) * 8,
      gear: "R"
    };
  }

  if (phase < 0.18) {
    return {
      speedKph: 0,
      gear: "N"
    };
  }

  const drivePhase = (phase - 0.18) / 0.82;
  const speed = drivePhase < 0.62
    ? (drivePhase / 0.62) * maxSpeedKph
    : (1 - (drivePhase - 0.62) / 0.38) * maxSpeedKph;

  return {
    speedKph: clamp(speed, 0, maxSpeedKph),
    gear: automaticGear(speed)
  };
}

function calibratedSpeedAngle(speedKph) {
  const speed = clamp(speedKph, 0, maxSpeedKph);

  for (let index = 0; index < speedNeedleCalibration.length - 1; index += 1) {
    const current = speedNeedleCalibration[index];
    const next = speedNeedleCalibration[index + 1];
    if (speed >= current.speedKph && speed <= next.speedKph) {
      const ratio = (speed - current.speedKph) / (next.speedKph - current.speedKph);
      return current.angleDeg + (next.angleDeg - current.angleDeg) * ratio;
    }
  }

  return speedNeedleCalibration[speedNeedleCalibration.length - 1].angleDeg;
}

function drawSpeedNeedle(ctx, speedKph) {
  const angleRad = (calibratedSpeedAngle(speedKph) * Math.PI) / 180;
  const pivotX = 0;
  const pivotY = 0;
  const needleLength = 158;

  ctx.save();
  ctx.translate(pivotX, pivotY);
  ctx.rotate(angleRad);
  ctx.shadowBlur = 10;
  ctx.shadowColor = "rgba(255,255,255,0.55)";
  ctx.strokeStyle = "rgba(245, 248, 255, 0.96)";
  ctx.lineWidth = 5;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(needleLength, 0);
  ctx.stroke();

  ctx.fillStyle = "rgba(225, 230, 238, 0.96)";
  ctx.beginPath();
  ctx.arc(0, 0, 9, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawGearAndSpeedText(ctx, speedKph, gear) {
  ctx.save();
  ctx.fillStyle = "rgba(255,255,255,0.96)";
  ctx.textAlign = "center";
  ctx.shadowBlur = 8;
  ctx.shadowColor = "rgba(0,0,0,0.9)";
  ctx.font = "italic 700 34px Inter, sans-serif";
  ctx.fillText(gear, 95, -2);
  ctx.font = "800 52px Inter, sans-serif";
  ctx.fillText(String(Math.round(speedKph)).padStart(3, "0"), 84, 62);
  ctx.font = "800 27px Inter, sans-serif";
  ctx.fillText("KM/H", 84, 96);
  ctx.restore();
}

function drawReferenceSpeedDial(theme) {
  const surface = useScreen("speed");
  const { canvas, ctx, cx, cy } = surface;
  clearRoundScreen(surface, theme);

  if (visualAssets.speedDialBase.complete && visualAssets.speedDialBase.naturalWidth > 0) {
    ctx.drawImage(visualAssets.speedDialBase, 0, 0, canvas.width, canvas.height);

    ctx.save();
    ctx.translate(cx, cy);
    drawSpeedNeedle(ctx, state.displayed.speedKph);
    drawGearAndSpeedText(ctx, state.displayed.speedKph, state.displayed.gear);
    ctx.restore();

    return;
  }

  ctx.fillStyle = theme.text;
  ctx.textAlign = "center";
  ctx.font = "700 18px Inter, sans-serif";
  ctx.fillText("Loading Griffin SVG", cx, cy);
}

function drawStartup(theme, progress) {
  const surface = useScreen("speed");
  clearRoundScreen(surface, theme);
  const { ctx, cx, cy, canvas } = surface;
  ctx.save();
  ctx.textAlign = "center";
  ctx.fillStyle = theme.primary;
  ctx.font = "700 32px Inter, sans-serif";
  ctx.fillText("AYGO", cx, cy - 12);
  ctx.fillStyle = theme.text;
  ctx.font = "700 13px Inter, sans-serif";
  ctx.fillText("GAUGE KIT", cx, cy + 14);
  ctx.strokeStyle = "rgba(255, 255, 255, 0.18)";
  ctx.lineWidth = 2;
  ctx.strokeRect(cx - canvas.width * 0.24, cy + 34, canvas.width * 0.48, 8);
  ctx.fillStyle = theme.secondary;
  ctx.fillRect(cx - canvas.width * 0.24, cy + 34, canvas.width * 0.48 * clamp(progress, 0, 1), 8);
  ctx.restore();
}

function drawTelemetryScreens(theme) {
  drawReferenceSpeedDial(theme);
}

function drawFrame(nowMs) {
  state.startedAtMs ??= nowMs;
  const theme = getTheme(state.themeName);
  const seconds = nowMs / 1000;
  const startupProgress = (nowMs - state.startedAtMs) / 1000;

  if (startupProgress < 1) {
    drawStartup(theme, startupProgress);
    requestAnimationFrame(drawFrame);
    return;
  }

  if (state.mode === "dynamic") {
    const next = dynamicTarget(seconds);
    state.target.speedKph = next.speedKph;
    state.target.gear = next.gear;
  }

  state.displayed.speedKph = smoothValue(state.displayed.speedKph, state.target.speedKph, 0.08);
  state.displayed.gear = state.target.gear;

  drawTelemetryScreens(theme);
  readouts.speed.textContent = String(Math.round(state.displayed.speedKph));
  readouts.gear.textContent = state.displayed.gear;

  requestAnimationFrame(drawFrame);
}

requestAnimationFrame(drawFrame);
