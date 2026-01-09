<<<<<<< HEAD
🔥 CloudRover

Cloud-Based Fire & Gas Detection Robot

📌 Overview

CloudRover is a cloud-connected safety robot designed to monitor hazardous environments such as industrial plants, warehouses, and disaster zones. The robot detects gas leaks and fire using onboard sensors and sends real-time alerts to the cloud for remote monitoring. This system reduces human risk and enables fast, reliable hazard detection.

🚨 Problem

Manual monitoring of hazardous industrial environments is dangerous and inefficient. Fire, toxic gas leaks, and low visibility make it risky for humans to inspect such areas.

💡 Solution

CloudRover is an autonomous sensor-based robot that:

Detects gas and fire

Sends live data to the cloud via MQTT

Uses a cloud backend to validate and filter sensor signals

Displays real-time status on a web dashboard

This allows remote monitoring of dangerous environments in real time.

🧠 System Architecture
ESP8266 Robot
     ↓
Wi-Fi / Internet
     ↓
HiveMQ (MQTT Broker)
     ↓
Node.js Backend
     ↓
Firebase Realtime Database
     ↓
React Web Dashboard

🔌 Hardware Used

ESP8266 (ESP-12)

Gas Sensor

Flame Sensor

Motor Driver

Wheels & Chassis

Power Supply

☁️ Software & Cloud Technologies

ESP8266 Arduino Framework

MQTT (HiveMQ Broker)

Node.js Backend Server

Firebase Realtime Database

React (Vite) Web Dashboard

🖥️ Dashboard Features

Live robot status (SAFE / DANGER / OFFLINE)

Fire and gas detection status

Cloud-filtered alerts

Real-time updates

Offline detection

🚀 How to Run Locally
1️⃣ Backend
cd backend
npm install
node server.js

2️⃣ React Dashboard
cd dashboard
npm install
npm run dev

3️⃣ Robot

Upload ESP code from /esp-code to ESP8266 using Arduino IDE.

🎥 Demo

See the project demo video for live robot and dashboard working.

🌍 Impact

CloudRover improves industrial and emergency safety by:

Reducing human exposure to dangerous environments

Enabling fast fire and gas detection

Providing real-time remote monitoring

Being scalable for smart cities and industrial safety

🔮 Future Scope

GPS tracking of robot

AI-based fire prediction

Multi-robot monitoring

Mobile app integration

Autonomous navigation

🏆 Hackathon Challenge

Smart Cities / Disaster Management / Industrial Safety
>>>>>>> origin/main
