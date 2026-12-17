import type { Request, Response } from "express";
import { createJob, getAllJobs } from "./job.service.js";
import { processNextJob } from "../workers/worker.service.js";
import { retryFailedJobs } from "../recovery/recovery.service.js";

export async function submitJob(req: Request, res: Response) {
  try {
    const { name, estimatedDurationMs, deadlineAt, priority } = req.body;

    if (
      !name ||
      !Number.isFinite(estimatedDurationMs) ||
      estimatedDurationMs <= 0 ||
      !deadlineAt ||
      !["LOW", "MEDIUM", "HIGH"].includes(priority)
    ) {
      return res.status(400).json({ message: "Invalid job details" });
    }

    const job = await createJob({
      name,
      estimatedDurationMs,
      deadlineAt: new Date(deadlineAt),
      priority,
    });

    return res.status(201).json(job);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Failed to create job" });
  }
}

export async function listJobs(_req: Request, res: Response) {
  try {
    const jobs = await getAllJobs();
    return res.status(200).json(jobs);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Failed to retrieve jobs" });
  }
}

export async function runNextJob(_req: Request, res: Response) {
  try {
    const processed = await processNextJob();
    return res.status(200).json({
      message: processed ? "Job processed successfully" : "No queued jobs available",
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Worker execution failed" });
  }
}

export async function retryJobs(_req: Request, res: Response) {
  try {
    const retried = await retryFailedJobs();
    return res.status(200).json({
      message: `${retried} failed job(s) queued for retry`,
      retried,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Failed to retry jobs" });
  }
}
