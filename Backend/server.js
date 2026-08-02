import express, { urlencoded } from "express";
import "dotenv/config";
import { errorHandler } from "./Middleware/errorHandler.js";
import goalsRouter from "./Routes/goalsRoute.js";

const PORT = process.env.PORT || 5000;
const app = express();

app.use(express.json());
app.use(urlencoded({ extended: false }));

app.use("/api/goals", goalsRouter);

app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Server started on port ${PORT}`);
});
