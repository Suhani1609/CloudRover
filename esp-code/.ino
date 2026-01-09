#include <ESP8266WiFi.h>
#include <PubSubClient.h>

/* ---------- WIFI ---------- */
const char* ssid     = "CloudRover";
const char* password = "RAS@345678";

/* ---------- MQTT ---------- */
const char* mqttServer = "broker.hivemq.com";
const int   mqttPort   = 1883;
const char* topic      = "cloudrover/data";

/* ---------- PINS ---------- */
#define ALERT_PIN D5
#define LED_PIN   LED_BUILTIN

WiFiClient espClient;
PubSubClient client(espClient);

/* ---------- STATE ---------- */
unsigned long pulseStart = 0;
int pulseCount = 0;
String alertStatus = "SAFE";

/* ---------- TIMERS ---------- */
unsigned long lastWiFiAttempt = 0;
unsigned long lastPublish = 0;

/* ================================================= */

void setup() {
  Serial.begin(9600);
  pinMode(ALERT_PIN, INPUT);
  pinMode(LED_PIN, OUTPUT);
  digitalWrite(LED_PIN, HIGH);

  Serial.println("\nESP8266 DEBUG MODE (WiFi optional)");
  WiFi.begin(ssid, password);
  client.setServer(mqttServer, mqttPort);
}

/* ================================================= */

void loop() {

  /* ---------- SERIAL ALWAYS WORKS ---------- */
  decodeAlertSignal();

  /* ---------- WIFI (NON-BLOCKING) ---------- */
  if (WiFi.status() != WL_CONNECTED) {
    if (millis() - lastWiFiAttempt > 5000) {
      Serial.println("📶 WiFi not connected, retrying...");
      WiFi.begin(ssid, password);
      lastWiFiAttempt = millis();
    }
  } else {
    digitalWrite(LED_PIN, LOW);
  }

  /* ---------- MQTT (NON-BLOCKING) ---------- */
  if (WiFi.status() == WL_CONNECTED) {
    if (!client.connected()) {
      client.connect("CloudRoverESP");
    } else {
      client.loop();
    }
  }

  /* ---------- MQTT PUBLISH (OPTIONAL) ---------- */
  if (millis() - lastPublish > 2000) {
    publishStatus();
    lastPublish = millis();
  }
}

/* ================================================= */
/* ------------ ALERT DECODER ---------------------- */

void decodeAlertSignal() {

  if (digitalRead(ALERT_PIN) == HIGH) {

    pulseStart = millis();
    Serial.println("⚡ Pulse detected");

    while (digitalRead(ALERT_PIN) == HIGH);  // short block only
    unsigned long duration = millis() - pulseStart;

    Serial.print("⏱ Pulse duration: ");
    Serial.print(duration);
    Serial.println(" ms");

    if (duration < 400) {
      pulseCount++;
      Serial.print("🔥 Short pulse count: ");
      Serial.println(pulseCount);
    }
    else if (duration >= 800) {
      alertStatus = "GAS_DETECTED";
      pulseCount = 0;
      Serial.println("💨 GAS DETECTED");
    }
  }

  if (pulseCount == 3) {
    alertStatus = "FIRE_DETECTED";
    pulseCount = 0;
    Serial.println("🔥 FIRE DETECTED");
  }
}

/* ================================================= */
/* ------------ PUBLISH / SERIAL ------------------- */

void publishStatus() {

  String json = "{";
  json += "\"status\":\"" + alertStatus + "\",";
  json += "\"uptime\":" + String(millis());
  json += "}";

  Serial.print("📤 STATUS: ");
  Serial.println(json);

  if (WiFi.status() == WL_CONNECTED && client.connected()) {
    client.publish(topic, json.c_str());
    Serial.println("☁ MQTT SENT");
  } else {
    Serial.println("📡 MQTT SKIPPED (No WiFi)");
  }

  alertStatus = "SAFE";
  Serial.println("---------------------------");
}