import { scheduleNextJob } from "../modules/scheduler/scheduler.service.js";
import { pool } from "../config/database.js";

async function main() {
  try {
    const job = await scheduleNextJob();

    console.log("Scheduler selection result:");
    console.log(job);
  } finally {
    await pool.end();
  }
}

main().catch(console.error);
