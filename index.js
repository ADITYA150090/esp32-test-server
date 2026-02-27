const express = require("express");
const app = express();

app.use(express.json());

app.get("/ping", (req, res) => {
    res.json({
        message: "Hello ESP32 🚀",
        time: new Date()
    });
});

app.post("/data", (req, res) => {
    console.log("Received from ESP32:", req.body);
    res.json({ status: "Data received successfully" });
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});