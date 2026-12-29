const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Sinu Portfolio Backend is running");
});

app.get("/api/health", (req, res) => {
  res.json({ status: "ok", message: "Backend is healthy" });
});
const messages = [];

app.post("/api/contact", (req, res) => {
  const { name, email, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({
      success: false,
      message: "Name, email and message are required",
    });
  }

  const newMessage = {
    id: Date.now(),
    name,
    email,
    message,
    createdAt: new Date(),
  };

  messages.push(newMessage);

  console.log("New contact message:", newMessage);

  res.status(201).json({
    success: true,
    message: "Message received successfully",
  });
});
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});