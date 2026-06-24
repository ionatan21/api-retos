const { handleCors, sendJson } = require("./_utils");

module.exports = function handler(req, res) {
  if (handleCors(req, res)) return;

  return sendJson(res, 200, {
    ok: true,
    service: "api-retos-familiares"
  });
};
