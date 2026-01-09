const express = require("express");
const mqtt = require("mqtt");
const admin = require("firebase-admin");
const cors = require("cors");

const serviceAccount = require("./firebase-key.json");

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
  databaseURL:
    "https://cloudrover-383c3-default-rtdb.asia-southeast1.firebasedatabase.app/",
});

const db = admin.database();
const app = express();
app.use(cors());
app.use(express.json());

/* ---------------- MQTT ---------------- */
const mqttClient = mqtt.connect("mqtt://broker.hivemq.com");

let dangerCount = 0;
let safeCount = 0;
let currentStatus = "SAFE";

mqttClient.on("connect", () => {
  console.log("MQTT Connected");
  mqttClient.subscribe("cloudrover/data");
});

mqttClient.on("message", async (topic, msg) => {
  try {
    const d = JSON.parse(msg.toString());

    const espStatus = d.status || "SAFE";
    const uptime = d.uptime || 0;

    // ESP decides hazard
    const isDanger =
      espStatus === "GAS_DETECTED" ||
      espStatus === "FIRE_DETECTED";

    // Stability filter
    if (isDanger) {
      dangerCount++;
      safeCount = 0;
    } else {
      safeCount++;
      dangerCount = 0;
    }

    // Change state only when stable
    if (dangerCount >= 2) currentStatus = "DANGER";
    if (safeCount >= 4) currentStatus = "SAFE";

    await db.ref("robots/R1/current").set({
      espStatus,
      status: currentStatus,
      uptime,
      time: Date.now()
    });

    console.log(`ESP: ${espStatus} → Cloud: ${currentStatus}`);
  } catch (err) {
    console.error("Invalid MQTT message");
  }
});

/* ---------------- Test API ---------------- */
app.post("/simulate", async (req, res) => {
  mqttClient.publish("cloudrover/data", JSON.stringify(req.body));
  res.send({ success: true });
});

app.listen(5000, () => console.log("Server running on port 5000"));
