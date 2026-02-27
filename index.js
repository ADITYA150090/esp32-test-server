const express = require("express");
const app = express();

app.use(express.json());

app.get("/ping", (req, res) => {
    res.json({ message: "Hello ESP32 🚀" });
});

app.post("/data", (req, res) => {
    console.log("Received from ESP32:", req.body);
    res.json({ status: "Data received successfully" });
});

// 🔥 IMPORTANT LINE
const PORT = process.env.PORT || 3000;

app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
});