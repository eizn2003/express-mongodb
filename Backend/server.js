import express, { urlencoded } from "express";
import "dotenv/config";
import chalk from "chalk";
import { errorHandler } from "./Middleware/errorHandler.js";
import { connectDB } from "./config/db.js";
import goalsRouter from "./Routes/goalsRoute.js";
import usersRouter from './Routes/usersRoute.js'

connectDB();

const PORT = process.env.PORT || 5000;
const app = express();

app.use(express.json());
app.use(urlencoded({ extended: false }));

app.use("/api/goals", goalsRouter);
app.use("/api/users", usersRouter);

app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Server started on port ${PORT}`);
});
