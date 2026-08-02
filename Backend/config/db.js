import mongoose from "mongoose";
import chalk from "chalk";

export const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log(
      chalk.cyan.underline(`MongoDB Connected: ${conn.connection.host}`),
    );
  } catch (error) {
    console.log(error);
    process.exit(1);
  }
};
