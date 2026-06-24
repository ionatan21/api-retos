const fs = require("fs");
const path = require("path");

const DATA_DIR = path.join(process.cwd(), "data");
const QUESTION_FILES = [
  "math.json",
  "general-culture.json",
  "reading.json",
  "creativity.json",
  "family.json",
  "memory.json"
];

function readJson(fileName) {
  const filePath = path.join(DATA_DIR, fileName);
  return JSON.parse(fs.readFileSync(filePath, "utf8"));
}

function getAllQuestions() {
  return QUESTION_FILES.flatMap((fileName) => readJson(fileName));
}

function getCategories() {
  const questions = getAllQuestions();
  const grouped = new Map();

  for (const item of questions) {
    const current = grouped.get(item.category) || {
      category: item.category,
      total: 0,
      easy: 0,
      intermediate: 0,
      types: new Set()
    };

    current.total += 1;
    current[item.difficulty] = (current[item.difficulty] || 0) + 1;
    current.types.add(item.type || "question");
    grouped.set(item.category, current);
  }

  return Array.from(grouped.values()).map((item) => ({
    ...item,
    types: Array.from(item.types)
  }));
}

function sendJson(res, statusCode, payload) {
  res.statusCode = statusCode;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  res.end(JSON.stringify(payload, null, 2));
}

function handleCors(req, res) {
  if (req.method === "OPTIONS") {
    sendJson(res, 204, {});
    return true;
  }

  return false;
}

function normalize(value) {
  return String(value || "").trim().toLowerCase();
}

function toPositiveInteger(value, fallback) {
  const parsed = Number.parseInt(value, 10);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : fallback;
}

function shuffle(items) {
  return [...items].sort(() => Math.random() - 0.5);
}

module.exports = {
  getAllQuestions,
  getCategories,
  handleCors,
  normalize,
  sendJson,
  shuffle,
  toPositiveInteger
};
