const fs = require("fs");
const path = require("path");

const dataDir = path.join(process.cwd(), "data");
const requiredFields = ["category", "question", "options", "correctAnswer", "points", "difficulty"];
const allowedDifficulties = new Set(["easy", "intermediate"]);

let total = 0;
let hasError = false;

for (const fileName of fs.readdirSync(dataDir).filter((file) => file.endsWith(".json"))) {
  const filePath = path.join(dataDir, fileName);
  const items = JSON.parse(fs.readFileSync(filePath, "utf8"));

  if (!Array.isArray(items)) {
    console.error(`${fileName}: debe contener un arreglo`);
    hasError = true;
    continue;
  }

  items.forEach((item, index) => {
    for (const field of requiredFields) {
      if (!(field in item)) {
        console.error(`${fileName}[${index}]: falta el campo ${field}`);
        hasError = true;
      }
    }

    if (!Array.isArray(item.options)) {
      console.error(`${fileName}[${index}]: options debe ser un arreglo`);
      hasError = true;
    }

    if (!allowedDifficulties.has(item.difficulty)) {
      console.error(`${fileName}[${index}]: difficulty debe ser easy o intermediate`);
      hasError = true;
    }
  });

  total += items.length;
}

if (hasError) {
  process.exit(1);
}

console.log(`Datos validos: ${total} elementos.`);
