import { createJob } from "../modules/jobs/job.service.js";
import { pool } from "../config/database.js";

async function main() {
  try {
    const job = await createJob({
      name: "Test Cloud Batch Job",
      estimatedDurationMs: 5000,
      deadlineAt: new Date(Date.now() + 60000),
      priority: "HIGH",
    });

    console.log("Job created successfully!");
    console.log(job);
  } finally {
    await pool.end();
  }
}

main().catch(console.error);
