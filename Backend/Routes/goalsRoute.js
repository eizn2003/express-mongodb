import express from "express";
import {
  getGoals,
  createGoals,
  updateGoals,
  deleteGoals,
} from "../Controllers/goalController.js";
const router = express.Router();

router.route("/").get(getGoals).post(createGoals);
router.route("/:id").put(updateGoals).delete(deleteGoals);

export default router;
