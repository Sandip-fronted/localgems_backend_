const express = require("express");
const {
  addTalent,
  getTalents,
  getTalentById,
  updateTalent,
  deleteTalent,
} = require("../controllers/talentController");

const router = express.Router();

router.post("/", addTalent);
router.get("/", getTalents);
router.get("/:id", getTalentById);
router.put("/:id", updateTalent);
router.delete("/:id", deleteTalent);

module.exports = router;
