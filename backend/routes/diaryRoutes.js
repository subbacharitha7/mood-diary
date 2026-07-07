const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");

const {
  createDiary,
  getDiaries,
  getSingleDiary,
  deleteDiary,
  editDiary
} = require("../controllers/diaryController");

router.post("/create", protect, createDiary);
router.get("/user/:userId", protect, getDiaries);
router.get("/:id", protect, getSingleDiary);
router.delete("/:id", protect, deleteDiary);
router.put("/:id", protect, editDiary);

module.exports = router;