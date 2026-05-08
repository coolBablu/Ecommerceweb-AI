const { HttpError } = require("../utils/http");
const { verifyAuthToken } = require("../utils/jwt");

function requireAdmin(req, _res, next) {
  const authHeader = req.headers.authorization;
  const bearerToken = authHeader?.startsWith("Bearer ")
    ? authHeader.slice("Bearer ".length).trim()
    : "";
  const token = bearerToken || req.headers["x-auth-token"];

  if (token) {
    try {
      const decoded = verifyAuthToken(token);
      if (decoded?.role !== "admin") {
        next(new HttpError(403, "Forbidden: admin access required."));
        return;
      }
      req.user = decoded;
      next();
      return;
    } catch {
      next(new HttpError(401, "Invalid or expired session."));
      return;
    }
  }

  const expectedToken = process.env.BACKEND_ADMIN_TOKEN;

  if (!expectedToken) {
    next(new HttpError(401, "Unauthorized."));
    return;
  }

  const receivedToken = req.headers["x-admin-token"];
  if (!receivedToken || receivedToken !== expectedToken) {
    next(new HttpError(403, "Forbidden: admin access required."));
    return;
  }

  next();
}

module.exports = { requireAdmin };
