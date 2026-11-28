// MQTT broker connection
const broker = "wss://broker.hivemq.com:8884/mqtt";

// MQTT topic used by the ESP32
const topic = "amrita/ece/project03/temperature";

// Connect to MQTT broker
const client = mqtt.connect(broker, {
    reconnectPeriod: 5000,
    connectTimeout: 30000
});

// Dashboard elements
const statusElement = document.getElementById("status");
const temperatureElement = document.getElementById("temperature");
const humidityElement = document.getElementById("humidity");
const readingIdElement = document.getElementById("readingId");
const updatedElement = document.getElementById("updated");

// When connected
client.on("connect", function () {
    console.log("Connected to MQTT broker");

    statusElement.textContent = "Connected";
    statusElement.style.color = "green";

    client.subscribe(topic, function (error) {
        if (error) {
            console.log("Subscription failed:", error);
        } else {
            console.log("Subscribed to:", topic);
        }
    });
});

// Receive sensor readings
client.on("message", function (receivedTopic, message) {

    try {
        const data = JSON.parse(message.toString());

        temperatureElement.textContent =
            data.temperature + " °C";

        humidityElement.textContent =
            data.humidity + " %";

        readingIdElement.textContent = data.id;

        updatedElement.textContent =
            new Date().toLocaleString();

        console.log("Received:", data);

    } catch (error) {
        console.log("Invalid sensor data:", error);
    }
});

// Connection lost
client.on("close", function () {
    statusElement.textContent = "Disconnected";
    statusElement.style.color = "red";
});

// Reconnecting
client.on("reconnect", function () {
    statusElement.textContent = "Reconnecting...";
    statusElement.style.color = "orange";
});

// Connection error
client.on("error", function (error) {
    console.log("MQTT Error:", error);
});
