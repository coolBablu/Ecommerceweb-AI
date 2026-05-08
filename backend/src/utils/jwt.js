const jwt = require("jsonwebtoken");

function getJwtSecret() {
  return process.env.BACKEND_JWT_SECRET || process.env.AUTH_SECRET;
}

function signAuthToken(payload) {
  const secret = getJwtSecret();
  if (!secret) {
    throw new Error("Missing BACKEND_JWT_SECRET or AUTH_SECRET for auth token signing.");
  }
  return jwt.sign(payload, secret, { expiresIn: "7d" });
}

function verifyAuthToken(token) {
  const secret = getJwtSecret();
  if (!secret) {
    throw new Error("Missing BACKEND_JWT_SECRET or AUTH_SECRET for auth token verification.");
  }
  return jwt.verify(token, secret);
}

module.exports = { signAuthToken, verifyAuthToken };
