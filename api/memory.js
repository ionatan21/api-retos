const { handleCors, sendJson, toPositiveInteger } = require("./_utils");

const WORD_BANK = [
  "sol",
  "rio",
  "casa",
  "libro",
  "mesa",
  "flor",
  "nube",
  "reloj",
  "puerta",
  "arbol",
  "camino",
  "familia",
  "escuela",
  "musica",
  "ventana",
  "jardin",
  "montana",
  "estrella",
  "zapato",
  "lapiz"
];

function pickWords(count) {
  return [...WORD_BANK].sort(() => Math.random() - 0.5).slice(0, count);
}

module.exports = function handler(req, res) {
  if (handleCors(req, res)) return;

  if (req.method !== "GET") {
    return sendJson(res, 405, { error: "Metodo no permitido" });
  }

  const count = Math.min(toPositiveInteger(req.query.count, 6), 12);
  const seconds = Math.min(toPositiveInteger(req.query.seconds, 30), 120);
  const words = pickWords(count);

  return sendJson(res, 200, {
    category: "memory",
    type: "memory",
    difficulty: count <= 6 ? "easy" : "intermediate",
    question: `Memoriza estas ${count} palabras durante ${seconds} segundos y luego escribelas sin mirar.`,
    options: [],
    correctAnswer: words,
    points: count <= 6 ? 10 : 20,
    timeLimitSeconds: seconds,
    words
  });
};
