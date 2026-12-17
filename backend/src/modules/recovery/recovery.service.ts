import { pool } from "../../config/database.js";

const MAX_ATTEMPTS = 3;

export async function markJobAsFailed(jobId: string): Promise<void> {
  await pool.query(
    `UPDATE jobs
     SET status = 'FAILED'
     WHERE id = $1 AND status = 'RUNNING'`,
    [jobId]
  );

  console.log("Job marked as FAILED:", jobId);
}

export async function retryFailedJobs(): Promise<number> {
  const result = await pool.query(
    `UPDATE jobs
     SET status = 'QUEUED',
         started_at = NULL
     WHERE status = 'FAILED'
       AND attempts < $1
     RETURNING id`,
    [MAX_ATTEMPTS]
  );

  console.log("Jobs queued for retry:", result.rowCount);

  return result.rowCount ?? 0;
}
