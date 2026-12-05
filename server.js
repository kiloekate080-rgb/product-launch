require("dotenv").config();
const express = require("express");
const path = require("path");
const rateLimit = require("express-rate-limit");
const { MongoClient } = require("mongodb");

const app = express();
app.set("trust proxy", 1); // Render sits behind a proxy
app.use(express.json({ limit: "10kb" }));
app.use(express.static(path.join(__dirname, "public")));

const uri = process.env.MONGODB_URI;
if (!uri) {
  console.error("Missing MONGODB_URI environment variable.");
  process.exit(1);
}
const client = new MongoClient(uri);
let contacts;

const limiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 10 });
const emailOk = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

app.get("/health", (req, res) => res.json({ ok: true }));

app.post("/api/contact", limiter, async (req, res) => {
  const name = String(req.body.name || "").trim().slice(0, 100);
  const email = String(req.body.email || "").trim().slice(0, 200);
  const message = String(req.body.message || "").trim().slice(0, 3000);

  if (!name || !message || !emailOk(email)) {
    return res.status(400).json({ error: "Please fill in your name, a valid email and a message." });
  }
  try {
    await contacts.insertOne({ name, email, message, createdAt: new Date() });
    res.status(201).json({ ok: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Could not save your message. Please try again." });
  }
});

async function start() {
  await client.connect();
  contacts = client.db(process.env.DB_NAME || "productlaunch").collection("contacts");
  const port = process.env.PORT || 3000;
  app.listen(port, () => console.log("Product Launch running on port " + port));
}
start().catch((err) => { console.error(err); process.exit(1); });
