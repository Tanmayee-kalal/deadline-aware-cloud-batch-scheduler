
import type { BatchJob } from "../../types/job.types.js";

// Calculate remaining slack time for a job
export function calculateSlackTime(
  job: BatchJob,
  currentTime: Date
): number {
  return (
    job.deadlineAt.getTime() -
    currentTime.getTime() -
    job.estimatedDurationMs
  );
}

// Select the next job based on deadline and priority
export function selectNextJob(
  jobs: BatchJob[],
  currentTime: Date = new Date()
): BatchJob | null {

  const waitingJobs = jobs.filter(
    (job) => job.status === "QUEUED"
  );

  if (waitingJobs.length === 0) {
    return null;
  }

  const priorityOrder: Record<BatchJob['priority'], number> = {
    HIGH: 1,
    MEDIUM: 2,
    LOW: 3,
  };

  return [...waitingJobs].sort((a, b) => {
    const slackA = calculateSlackTime(a, currentTime);
    const slackB = calculateSlackTime(b, currentTime);

    if (slackA !== slackB) {
      return slackA - slackB;
    }

    if (a.priority !== b.priority) {
      return (
        priorityOrder[a.priority] -
        priorityOrder[b.priority]
      );
    }

    return (
      a.submittedAt.getTime() -
      b.submittedAt.getTime()
    );
  })[0] ?? null;
}


import { getQueuedJobs, markJobAsRunning } from "../jobs/job.service.js";

export async function scheduleNextJob(): Promise<BatchJob | null> {
  const jobs = await getQueuedJobs();

  const job = selectNextJob(jobs, new Date());
  if (!job) return null;
  await markJobAsRunning(job.id);
  return { ...job, status: "RUNNING", startedAt: new Date(), attempts: job.attempts + 1 };
}
