const express = require("express");
const fs = require("fs");
const path = require("path");
const app = express();

app.use(express.json());
app.use(express.static(__dirname));

app.post("/save", (req, res) => {
  const { lat, lon } = req.body || {};
  if (!lat || !lon) return res.status(400).send("Missing lat/lon");
  const line = `${new Date().toISOString()} | Lat: ${lat} | Lon: ${lon}\n`;
  fs.appendFileSync(path.join(__dirname, "log.txt"), line);
  res.sendStatus(200);
});

app.get("/log", (req, res) => {
  const p = path.join(__dirname, "log.txt");
  if (!fs.existsSync(p)) return res.type("text").send("Chưa có dữ liệu");
  res.type("text").send(fs.readFileSync(p, "utf8"));
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log("Server running on", PORT));
