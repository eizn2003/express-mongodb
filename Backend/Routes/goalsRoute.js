import express from "express";
import {
	getGoals,
	createGoals,
	updateGoals,
	deleteGoals,
} from "../Controllers/goalController.js";
import { protect } from "../Middleware/authMiddleware.js";
const router = express.Router();

router.route("/").get(protect, getGoals).post(protect, createGoals);
router.route("/:id").put(protect, updateGoals).delete(protect, deleteGoals);

export default router;
