import { scheduleNextJob } from "../scheduler/scheduler.service.js";
import { markJobAsCompleted } from "../jobs/job.service.js";
import { markJobAsFailed } from "../recovery/recovery.service.js";

function wait(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function processNextJob(): Promise<boolean> {
  const job = await scheduleNextJob();

  if (!job) {
    console.log("No queued jobs available.");
    return false;
  }

  console.log("Executing job:", job.name);
  console.log("Attempt number:", job.attempts);

  try {
    if (
      job.name.startsWith("ALWAYSFAIL:") ||
      (job.name.startsWith("FAIL:") && job.attempts === 1)
    ) {
      throw new Error("Simulated job execution failure");
    }

    await wait(job.estimatedDurationMs);
    await markJobAsCompleted(job.id);

    console.log("Job completed:", job.name);
  } catch (error) {
    console.error("Job execution failed:", error);
    await markJobAsFailed(job.id);
  }

  return true;
}
