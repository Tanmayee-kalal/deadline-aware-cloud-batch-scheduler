import { testDatabaseConnection, pool } from "../config/database.js";

async function main() {
  try {
    await testDatabaseConnection();
  } finally {
    await pool.end();
  }
}

main().catch(console.error);
