const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;
const dataDir = process.env.DATA_DIR || path.join(__dirname, "data");
const dataFile = path.join(dataDir, "count.txt");

fs.mkdirSync(dataDir, { recursive: true });
if (!fs.existsSync(dataFile)) fs.writeFileSync(dataFile, "0");

app.use(express.static(path.join(__dirname, "public")));

app.get("/api/count", (req, res) => {
  let count = Number(fs.readFileSync(dataFile, "utf8")) || 0;
  count += 1;
  fs.writeFileSync(dataFile, String(count));
  res.set("Cache-Control", "no-store");
  res.json({ count });
});

app.listen(PORT, () => console.log(`Site running on port ${PORT}`));
