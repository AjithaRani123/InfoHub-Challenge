const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
const PORT = 3001;

// --- Quote API ---
app.get("/api/quote", (req, res) => {
  const quotes = [
    "Believe in yourself!",
    "Keep going, you're doing great!",
    "Every day is a new beginning."
  ];
  const random = Math.floor(Math.random() * quotes.length);
  res.json({ quote: quotes[random] });
});

// --- Weather API (mock data) ---
app.get("/api/weather", (req, res) => {
  res.json({ city: "Hyderabad", temp: 30, condition: "Sunny" });
});

// --- Currency API (mock data) ---
app.get("/api/currency", (req, res) => {
  const amount = parseFloat(req.query.amount) || 1;
  res.json({ usd: (amount * 0.012).toFixed(2), eur: (amount * 0.011).toFixed(2) });
});

app.listen(PORT, () => console.log(`✅ Server running on port ${PORT}`));