const roleData = require("../data/roleData");
const db = require("../config/db");

// Returns data based on the logged-in user's role
exports.getDashboard = (req, res) => {
  res.json({ role: req.user.role, ...roleData[req.user.role] });
};

// Admin-only: list all users
exports.getUsers = (req, res) => {
  const users = db.prepare("SELECT id,email,role FROM users").all();
  res.json(users);
};
