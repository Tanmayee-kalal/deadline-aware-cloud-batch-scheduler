import { pool } from "../config/database.js";
import { processNextJob } from "../modules/workers/worker.service.js";

async function main() {
  try {
    await processNextJob();
  } catch (error) {
    console.error("Worker test failed:", error);
  } finally {
    await pool.end();
  }
}

main();
