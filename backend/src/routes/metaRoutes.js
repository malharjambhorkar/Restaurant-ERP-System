const express = require("express");
const { getMenuCatalog } = require("../controllers/metaController");
const auth = require("../middleware/auth");

const router = express.Router();

router.use(auth);
router.get("/menu", getMenuCatalog);

module.exports = router;
