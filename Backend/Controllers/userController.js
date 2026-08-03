import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import asyncHandler from "express-async-handler";
import { User } from "../models/userModel.js";

//@desc Register User
//@route POST /api/users
//@access Public
export const registerUser = asyncHandler(async (req, res) => {
	const { name, email, password } = req.body || {};

	if (!name || !email || !password) {
		res.status(400);
		throw new Error("Please Fill in all fields!");
	}

	//check if user exist
	const userExist = await User.findOne({ email });

	if (userExist) {
		res.status(400);
		throw new Error("User with this Email already Exists!");
	}

	//Hash password
	const salt = await bcrypt.genSalt(10);
	const hashedPassword = await bcrypt.hash(password, salt);

	//create User
	const user = await User.create({
		name,
		email,
		password: hashedPassword,
	});

	if (user) {
		res.status(201).json({
			_id: user.id,
			name: user.name,
			email: user.email,
			token: generateToken(user._id),
		});
	} else {
		res.status(400);
		throw new Error("Invalid user data!");
	}
});

//@desc Authenticate User
//@route POST /api/users/login
//@access Public
export const loginUser = asyncHandler(async (req, res) => {
	const { email, password } = req.body || {};

	//check if user exists
	const user = await User.findOne({ email });

	//Login user
	if (user && (await bcrypt.compare(password, user.password))) {
		res.status(200).json({
			message: "Logged in successfully",
			_id: user.id,
			name: user.name,
			email: user.email,
			token: generateToken(user._id),
		});
	} else {
		res.status(400);
		throw new Error("Invalid user data!");
	}
});

//@desc Get user data
//@route GET /api/users/me
//@access Public
export const getMe = asyncHandler(async (req, res) => {
	const { _id, email, name } = await User.findById(req.user.id);

	res.status(200).json({
		name,
		email,
	});
});

const generateToken = (id) => {
	return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "30d" });
};
