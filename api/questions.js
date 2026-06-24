const {
  getAllQuestions,
  handleCors,
  normalize,
  sendJson,
  shuffle,
  toPositiveInteger
} = require("./_utils");

module.exports = function handler(req, res) {
  if (handleCors(req, res)) return;

  if (req.method !== "GET") {
    return sendJson(res, 405, { error: "Metodo no permitido" });
  }

  const { category, difficulty, limit, random } = req.query;
  const categoryFilter = normalize(category);
  const difficultyFilter = normalize(difficulty);
  const shouldRandomize = normalize(random) === "true";
  const maxItems = toPositiveInteger(limit, null);

  let questions = getAllQuestions();

  if (categoryFilter) {
    questions = questions.filter((item) => normalize(item.category) === categoryFilter);
  }

  if (difficultyFilter) {
    questions = questions.filter((item) => normalize(item.difficulty) === difficultyFilter);
  }

  if (shouldRandomize) {
    questions = shuffle(questions);
  }

  if (maxItems) {
    questions = questions.slice(0, maxItems);
  }

  return sendJson(res, 200, {
    total: questions.length,
    filters: {
      category: category || null,
      difficulty: difficulty || null,
      limit: maxItems,
      random: shouldRandomize
    },
    data: questions
  });
};
