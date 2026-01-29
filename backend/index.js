import express from "express";
import path from "path";

const app = express();

// Use dynamic port for Render
const PORT = process.env.PORT || 3001;

// Serve frontend folder as static files
app.use(express.static(path.join(process.cwd(), "../frontend")));

// Optional: default route to serve index.html
app.get("/", (req, res) => {
  res.sendFile(path.join(process.cwd(), "../frontend/index.html"));
});

// Example API route
app.post("/api/messages", express.json(), (req, res) => {
  const text = req.body.text;
  console.log("Received message:", text);
  res.json({ status: "ok", received: text + " from server"});
});

// Listen on the dynamic port
app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server running on port ${PORT}`);
});

