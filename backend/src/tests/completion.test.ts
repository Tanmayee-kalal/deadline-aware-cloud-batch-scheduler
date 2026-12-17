import { markJobAsCompleted } from "../modules/jobs/job.service.js";
import { pool } from "../config/database.js";

async function main() {
  try {
    const result = await pool.query(
      "SELECT id FROM jobs WHERE status = 'RUNNING' ORDER BY started_at DESC LIMIT 1"
    );

    if (result.rows.length === 0) {
      console.log("No running jobs found.");
      return;
    }

    const jobId = result.rows[0].id;
    await markJobAsCompleted(jobId);

    console.log("Job marked as COMPLETED:", jobId);
  } finally {
    await pool.end();
  }
}

main().catch(console.error);
