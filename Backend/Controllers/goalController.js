import asyncHandler from "express-async-handler";
import { Goal } from "../models/goalModel.js";
import { User } from "../models/userModel.js";

//@desc Get Goals
//@route GET /api/goals
//@access Private
export const getGoals = asyncHandler(async (req, res) => {
	const goals = await Goal.find({ user: req.user.id });
	res.status(200).json(goals);
});

//@desc Create Goals
//@route POST /api/goals
//@access Private
export const createGoals = asyncHandler(async (req, res) => {
	if (!req.body?.text) {
		res.status(400);
		throw new Error("Please include text field in your request");
	}

	const goal = await Goal.create({
		text: req.body.text,
		user: req.user.id,
	});
	res.status(200).json(goal);
});

//@desc Update Goals
//@route PUT /api/goals/:id
//@access Private
export const updateGoals = asyncHandler(async (req, res) => {
	const goal = await Goal.findById(req.params.id);

	if (!goal) {
		res.status(400);
		throw new Error("Goal Not Found!");
	}

	//Get user
	const user = await User.findById(req.user.id);

	//check for user
	if (!user) {
		res.status(401);
		throw new Error("User not found");
	}

	//Make sure logged in user is the one who updates the goal
	if (goal.user.toString() !== user.id) {
		res.status(401);
		throw new Error("Not authorized");
	}

	const updatedGoal = await Goal.findByIdAndUpdate(req.params.id, req.body, {
		new: true,
	});
	res.status(200).json(updatedGoal);
});

//@desc Delete Goals
//@route DELETE /api/goals/:id
//@access Private
export const deleteGoals = asyncHandler(async (req, res) => {
	const goal = await Goal.findById(req.params.id);

	if (!goal) {
		res.status(400);
		throw new Error("Goal Not Found!");
	}

	//Get user
	const user = await User.findById(req.user.id);

	//check for user
	if (!user) {
		res.status(401);
		throw new Error("User not found");
	}

	//Make sure logged in user is the one who deletes the goal
	if (goal.user.toString() !== user.id) {
		res.status(401);
		throw new Error("Not authorized");
	}

	const deleteGoal = await Goal.findByIdAndDelete(req.params.id);
	res.status(200).json({
		message: `Goal with id: ${req.params.id} has been deleted successfully`,
	});
});
