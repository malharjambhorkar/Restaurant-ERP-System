const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { query } = require("../config/db");
const { jwtSecret, jwtExpiresIn } = require("../config/env");
const { serializeUser } = require("../services/serializers");

function signToken(user) {
  return jwt.sign({ id: String(user.id), role: user.role }, jwtSecret, {
    expiresIn: jwtExpiresIn,
  });
}

async function register(req, res, next) {
  try {
    const { name, email, password, role } = req.body;
    const [existingUser] = await query("SELECT * FROM users WHERE email = ? LIMIT 1", [email]);

    if (existingUser) {
      return res.status(409).json({ message: "User already exists." });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const result = await query(
      "INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)",
      [name, email, hashedPassword, role || "staff"]
    );
    const [user] = await query("SELECT * FROM users WHERE id = ?", [result.insertId]);

    const token = signToken(user);
    res.status(201).json({
      token,
      user: serializeUser(user),
    });
  } catch (error) {
    next(error);
  }
}

async function login(req, res, next) {
  try {
    const { email, password } = req.body;
    const [user] = await query("SELECT * FROM users WHERE email = ? LIMIT 1", [email]);

    if (!user) {
      return res.status(401).json({ message: "Invalid email or password." });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ message: "Invalid email or password." });
    }

    const token = signToken(user);
    res.json({
      token,
      user: serializeUser(user),
    });
  } catch (error) {
    next(error);
  }
}

async function me(req, res) {
  res.json({ user: req.user });
}

module.exports = { register, login, me };
