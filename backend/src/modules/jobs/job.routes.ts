import { Router } from "express";
import {
  submitJob,
  listJobs,
  runNextJob,
  retryJobs,
} from "./job.controller.js";

const router = Router();

router.post("/", submitJob);
router.get("/", listJobs);
router.post("/run", runNextJob);
router.post("/retry", retryJobs);

export default router;
