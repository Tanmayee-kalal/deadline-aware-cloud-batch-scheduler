import { getAllJobs } from "../modules/jobs/job.service.js";
import { pool } from "../config/database.js";

async function main() {
  try {
    const jobs = await getAllJobs();

    console.log("Jobs retrieved successfully!");
    console.log(jobs);
  } finally {
    await pool.end();
  }
}

main().catch(console.error);
