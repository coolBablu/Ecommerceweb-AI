const { HttpError } = require("../utils/http");
const { verifyAuthToken } = require("../utils/jwt");

function requireAuth(req, _res, next) {
  const authHeader = req.headers.authorization;
  const bearerToken = authHeader?.startsWith("Bearer ")
    ? authHeader.slice("Bearer ".length).trim()
    : "";
  const token = bearerToken || req.headers["x-auth-token"];

  if (!token) {
    next(new HttpError(401, "Unauthorized."));
    return;
  }

  try {
    const decoded = verifyAuthToken(token);
    req.user = decoded;
    next();
  } catch {
    next(new HttpError(401, "Invalid or expired session."));
  }
}

module.exports = { requireAuth };
