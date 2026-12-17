import express from "express";
import cors from "cors";
import jobRoutes from "./modules/jobs/job.routes.js";

const app = express();
const PORT = 3000;

app.use(cors({
  origin: [
    "http://localhost:5173",
    "http://localhost:8081"
  ]
}));

app.use(express.json());

app.get("/", (_req, res) => {
  res.json({
    message: "Deadline-Aware Cloud Batch Job Scheduler API is running"
  });
});

app.use("/jobs", jobRoutes);

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
