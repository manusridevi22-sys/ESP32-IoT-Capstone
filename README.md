# ESP32-IoT-Capstone
Complete IoT environmental monitoring system with MQTT and live dashboard
# Smart Environmental Monitoring System

## 1. Project Overview

This project is an IoT-based Smart Environmental Monitoring System that measures temperature and humidity using an ESP32 and DHT22 sensor.

The sensor readings are transmitted through Wi-Fi using MQTT and displayed on a live web dashboard.

## 2. System Components

- ESP32 DevKit
- DHT22 temperature and humidity sensor
- Wi-Fi connection
- HiveMQ MQTT broker
- HTML, CSS and JavaScript dashboard
- MQTT.js library

## 3. System Architecture

The system follows this data flow:

DHT22 Sensor → ESP32 → Wi-Fi → MQTT Broker → Web Dashboard → User

Refer to the system architecture diagram in the `diagrams` folder.

## 4. Project Structure

```text
ESP32-IoT-Capstone/
│
├── firmware/
│   └── sketch.ino
│
├── dashboard/
│   ├── index.html
│   ├── style.css
│   └── script.js
│
├── diagrams/
│   ├── README.md
│   └── system_architecture.png
│
└── README.md
```

## 5. How It Works

1. The DHT22 sensor measures temperature and humidity.
2. The ESP32 reads the sensor values.
3. The ESP32 connects to Wi-Fi.
4. Sensor readings are published to the MQTT broker.
5. The web dashboard subscribes to the MQTT topic.
6. The dashboard displays live temperature and humidity readings.

## 6. Reliability

- Automatic Wi-Fi reconnection.
- Automatic MQTT reconnection.
- Sensor readings are temporarily buffered when communication is unavailable.
- Buffered readings are published after reconnection.
- The buffer uses RAM and is cleared if the ESP32 restarts or loses power.

## 7. Power Considerations

The prototype uses the Wokwi ESP32 simulation.

For a physical implementation, the ESP32 requires a suitable regulated power supply. Power consumption can be reduced by using suitable sampling intervals and sleep modes.

## 8. Security

- No Wi-Fi passwords or private credentials are stored in the firmware.
- The prototype uses a public MQTT broker.
- A production system should use an authenticated MQTT connection with appropriate access controls and encryption.

## 9. Testing

The system was tested using Wokwi simulation.

Testing included:
- Normal MQTT communication.
- Live dashboard updates.
- Simulated network disconnection.
- Buffering readings while offline.
- Reconnection and publishing buffered readings.

## 10. Limitations

- The prototype is simulated using Wokwi.
- The offline buffer is temporary RAM storage.
- The public MQTT broker is used for demonstration.

## 11. Conclusion

This project demonstrates a complete IoT data flow from sensor measurement to a human-readable web dashboard using ESP32, Wi-Fi and MQTT.
## 12. Live Dashboard
The Smart Environmental Monitoring dashboard can be accessed here:

[Open Live Dashboard](https://manusridevi22-sys.github.io/ESP32-IoT-Capstone/dashboard/)
