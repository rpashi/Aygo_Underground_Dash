#include <Adafruit_GFX.h>
#include <Adafruit_ILI9341.h>
#include <SPI.h>

#define TFT_CS 5
#define TFT_DC 2

Adafruit_ILI9341 tft = Adafruit_ILI9341(TFT_CS, TFT_DC);

struct Telemetry {
  float speedKph;
  float rpm;
  float coolantC;
  float batteryV;
};

Telemetry sampleTelemetry(float seconds) {
  Telemetry t;
  t.speedKph = 70 + sin(seconds * 0.7) * 25;
  t.rpm = 2600 + sin(seconds * 1.2) * 900;
  t.coolantC = 88 + sin(seconds * 0.1) * 3;
  t.batteryV = 13.8 + sin(seconds * 0.4) * 0.1;
  return t;
}

void drawTextTelemetry(const Telemetry &t) {
  tft.fillScreen(ILI9341_BLACK);
  tft.setTextColor(ILI9341_CYAN);
  tft.setTextSize(2);
  tft.setCursor(20, 30);
  tft.println("AYGO DASH SIM");

  tft.setTextColor(ILI9341_WHITE);
  tft.setCursor(20, 80);
  tft.print("Speed: ");
  tft.print((int)t.speedKph);
  tft.println(" km/h");

  tft.setCursor(20, 120);
  tft.print("RPM: ");
  tft.println((int)t.rpm);

  tft.setCursor(20, 160);
  tft.print("Coolant: ");
  tft.print((int)t.coolantC);
  tft.println(" C");

  tft.setCursor(20, 200);
  tft.print("Battery: ");
  tft.print(t.batteryV, 1);
  tft.println(" V");
}

void setup() {
  tft.begin();
  tft.setRotation(1);
}

void loop() {
  float seconds = millis() / 1000.0;
  Telemetry t = sampleTelemetry(seconds);
  drawTextTelemetry(t);
  delay(120);
}
