const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path");
const {
  hero,
  stats,
  stages,
  safetyTips,
  features,
  checklist,
  beltFitSteps,
  faqs,
  disclaimer,
  recommendSeat,
} = require("./data/seatData");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

function toNumber(value) {
  if (value === "" || value === null || value === undefined) return null;
  const n = Number(value);
  return Number.isFinite(n) && n >= 0 ? n : null;
}

app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", service: "SeatRight API" });
});

app.get("/api/content", (_req, res) => {
  res.json({
    hero,
    stats,
    stages,
    safetyTips,
    features,
    checklist,
    beltFitSteps,
    faqs,
    disclaimer,
  });
});

app.get("/api/stages", (_req, res) => {
  res.json({ stages });
});

app.get("/api/tips", (_req, res) => {
  res.json({ tips: safetyTips });
});

app.post("/api/recommend", (req, res) => {
  const { ageMonths, ageYears, weightKg, heightCm } = req.body || {};

  const monthsFromYears = toNumber(ageYears);
  const monthsDirect = toNumber(ageMonths);
  const ageMonthsFinal =
    monthsDirect !== null
      ? monthsDirect
      : monthsFromYears !== null
        ? Math.round(monthsFromYears * 12)
        : null;
  const weight = toNumber(weightKg);
  const height = toNumber(heightCm);

  if (ageMonthsFinal === null || weight === null || height === null) {
    return res.status(400).json({
      error: "Please provide age (months or years), weight (kg), and height (cm).",
    });
  }

  if (ageMonthsFinal > 216 || weight > 90 || height > 200) {
    return res.status(400).json({
      error: "Values look out of range. Please double-check the numbers.",
    });
  }

  const result = recommendSeat({
    ageMonths: ageMonthsFinal,
    weightKg: weight,
    heightCm: height,
  });

  return res.json({
    ...result,
    input: { ageMonths: ageMonthsFinal, weightKg: weight, heightCm: height },
  });
});

// Saved child profiles (Grow-With-Me Reminders)
const PROFILES_FILE = path.join(__dirname, "profiles.json");

function readProfiles() {
  try {
    if (!fs.existsSync(PROFILES_FILE)) return [];
    const parsed = JSON.parse(fs.readFileSync(PROFILES_FILE, "utf8"));
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeProfiles(profiles) {
  fs.writeFileSync(PROFILES_FILE, JSON.stringify(profiles, null, 2), "utf8");
}

app.get("/api/profiles", (_req, res) => {
  res.json({ profiles: readProfiles() });
});

app.post("/api/profiles", (req, res) => {
  const name = String(req.body?.name || "").trim();
  const ageMonths = toNumber(req.body?.ageMonths);
  const weightKg = toNumber(req.body?.weightKg);
  const heightCm = toNumber(req.body?.heightCm);

  if (!name || name.length > 60) {
    return res.status(400).json({ error: "Enter a name (up to 60 characters)." });
  }
  if (ageMonths === null || ageMonths > 216 || weightKg === null || weightKg < 2 || weightKg > 80 || heightCm === null || heightCm < 40 || heightCm > 200) {
    return res.status(400).json({ error: "Please provide valid age, weight, and height." });
  }

  const recommendation = recommendSeat({ ageMonths, weightKg, heightCm });
  const profile = {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    name,
    ageMonths,
    weightKg,
    heightCm,
    stage: recommendation.stage,
    createdAt: new Date().toISOString(),
  };
  const profiles = readProfiles();
  profiles.push(profile);
  writeProfiles(profiles);
  res.status(201).json({ profile });
});

app.delete("/api/profiles/:id", (req, res) => {
  const profiles = readProfiles();
  const next = profiles.filter((p) => p.id !== req.params.id);
  if (next.length === profiles.length) {
    return res.status(404).json({ error: "Profile not found" });
  }
  writeProfiles(next);
  res.json({ ok: true });
});

// Serve built client in production (if present)
const clientDist = path.join(__dirname, "..", "client", "dist");
app.use(express.static(clientDist));
app.get(/^\/(?!api).*/, (req, res, next) => {
  res.sendFile(path.join(clientDist, "index.html"), (err) => {
    if (err) next();
  });
});

app.use((req, res) => {
  res.status(404).json({ error: "Not found" });
});

app.listen(PORT, () => {
  console.log(`SeatRight API running on http://localhost:${PORT}`);
});
