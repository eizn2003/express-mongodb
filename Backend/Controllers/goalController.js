import asyncHandler from "express-async-handler";

//@desc Get Goals
//@route GET /api/goals
//@access Private
export const getGoals = asyncHandler(async(req, res) => {
    res.status(200).json({ message: "Ultimate goal" });
})

//@desc Create Goals
//@route POST /api/goals
//@access Private
export const createGoals = asyncHandler(async(req, res) => {
    if(!req.body?.text){
        res.status(400)
        throw new Error("Please include text field in your request")
    }
    res.status(200).json({ message: "Set goal" });
})

//@desc Update Goals
//@route PUT /api/goals/:id
//@access Private
export const updateGoals = asyncHandler(async(req, res) => {
    res.status(200).json({ message: `Update goal ${req.params.id}` });
})

//@desc Delete Goals
//@route DELETE /api/goals/:id
//@access Private
export const deleteGoals = asyncHandler(async(req, res) => {
    res.status(200).json({ message: `Delete goal ${req.params.id}` });
})