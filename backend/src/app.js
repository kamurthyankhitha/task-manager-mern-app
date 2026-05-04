import express from "express";
import morgan from "morgan";
import cors from "cors";
import taskRouter from "./routes/taskRoutes.js";

const app = express();

app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

// ONLY tasks route (no auth)
app.use("/tasks", taskRouter);

// test route (optional)
app.get("/", (req, res) => {
  res.send("API is working ✅");
});

export default app;
