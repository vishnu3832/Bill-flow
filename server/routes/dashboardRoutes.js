const express = require("express");
const router = express.Router();
const { auth, requireRole } = require("../middleware/auth");
const { getDashboard, getUsers } = require("../controllers/dashboardController");

router.get("/dashboard", auth, getDashboard);
router.get("/users", auth, requireRole("admin"), getUsers); // admin only

module.exports = router;
