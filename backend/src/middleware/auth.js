const jwt = require("jsonwebtoken");
const { query } = require("../config/db");
const { jwtSecret } = require("../config/env");
const { serializeUser } = require("../services/serializers");

async function auth(req, res, next) {
  try {
    const header = req.headers.authorization || "";
    const token = header.startsWith("Bearer ") ? header.slice(7) : null;

    if (!token) {
      return res.status(401).json({ message: "Access denied. Missing token." });
    }

    const payload = jwt.verify(token, jwtSecret);
    const [user] = await query("SELECT * FROM users WHERE id = ? LIMIT 1", [payload.id]);

    if (!user) {
      return res.status(401).json({ message: "Invalid token user." });
    }

    req.user = serializeUser(user);
    next();
  } catch (error) {
    next(error);
  }
}

module.exports = auth;
