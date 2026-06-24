const { getCategories, handleCors, sendJson } = require("./_utils");

module.exports = function handler(req, res) {
  if (handleCors(req, res)) return;

  if (req.method !== "GET") {
    return sendJson(res, 405, { error: "Metodo no permitido" });
  }

  return sendJson(res, 200, {
    totalCategories: getCategories().length,
    categories: getCategories()
  });
};
