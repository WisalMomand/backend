const express = require("express");
const router = express.Router();
const mcqController = require("../controllers/mcqController");

router.get("/", mcqController.getAllMcqs);
router.get("/:id", mcqController.getMcq);
router.get("/subject/:subject", mcqController.getMcqsBySubject);

router.post("/", mcqController.createMcq);
router.put("/:id", mcqController.updateMcq);
router.delete("/:id", mcqController.deleteMcq);

module.exports = router;



