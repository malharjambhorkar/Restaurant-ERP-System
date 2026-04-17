const express = require("express");
const {
  getReservations,
  createReservation,
  updateReservation,
  deleteReservation,
} = require("../controllers/reservationController");
const auth = require("../middleware/auth");
const authorize = require("../middleware/authorize");

const router = express.Router();

router.use(auth);
router.get("/", authorize("admin", "receptionist"), getReservations);
router.post("/", authorize("admin", "receptionist"), createReservation);
router.put("/:id", authorize("admin", "receptionist"), updateReservation);
router.delete("/:id", authorize("admin", "receptionist"), deleteReservation);

module.exports = router;
