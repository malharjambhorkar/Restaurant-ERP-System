const express = require("express");
const { getTables, createTable, updateTable } = require("../controllers/tableController");
const auth = require("../middleware/auth");
const authorize = require("../middleware/authorize");

const router = express.Router();

router.use(auth);
router.get("/", authorize("admin", "receptionist", "staff"), getTables);
router.post("/", authorize("admin"), createTable);
router.put("/:id", authorize("admin"), updateTable);

module.exports = router;
