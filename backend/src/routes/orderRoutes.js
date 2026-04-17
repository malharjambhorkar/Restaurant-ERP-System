const express = require("express");
const { getOrders, createOrder, updateOrder, deleteOrder } = require("../controllers/orderController");
const auth = require("../middleware/auth");
const authorize = require("../middleware/authorize");

const router = express.Router();

router.use(auth);
router.get("/", authorize("admin", "staff"), getOrders);
router.post("/", authorize("admin", "staff"), createOrder);
router.put("/:id", authorize("admin", "staff"), updateOrder);
router.delete("/:id", authorize("admin", "staff"), deleteOrder);

module.exports = router;
