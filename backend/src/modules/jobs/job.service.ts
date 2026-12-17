import { randomUUID } from "node:crypto";
import { pool } from "../../config/database.js";
import type { BatchJob, CreateJobInput } from "../../types/job.types.js";

export async function createJob(
  input: CreateJobInput
): Promise<BatchJob> {
  const id = randomUUID();

  const result = await pool.query(
    `INSERT INTO jobs (
      id,
      name,
      estimated_duration_ms,
      deadline_at,
      priority
    )
    VALUES ($1, $2, $3, $4, $5)
    RETURNING *`,
    [
      id,
      input.name,
      input.estimatedDurationMs,
      input.deadlineAt,
      input.priority,
    ]
  );

  const row = result.rows[0];

  return {
    id: row.id,
    name: row.name,
    estimatedDurationMs: row.estimated_duration_ms,
    deadlineAt: row.deadline_at,
    priority: row.priority,
    submittedAt: row.submitted_at,
    status: row.status,
    startedAt: row.started_at ?? undefined,
    completedAt: row.completed_at ?? undefined,
    attempts: row.attempts,
  };
}

export async function getAllJobs(): Promise<BatchJob[]> {
  const result = await pool.query(
    `SELECT * FROM jobs ORDER BY submitted_at ASC`
  );

  return result.rows.map((row) => ({
    id: row.id,
    name: row.name,
    estimatedDurationMs: row.estimated_duration_ms,
    deadlineAt: row.deadline_at,
    priority: row.priority,
    submittedAt: row.submitted_at,
    status: row.status,
    startedAt: row.started_at ?? undefined,
    completedAt: row.completed_at ?? undefined,
    attempts: row.attempts,
  }));
}

export async function getQueuedJobs(): Promise<BatchJob[]> {
  const result = await pool.query(
    `SELECT * FROM jobs WHERE status = 'QUEUED'`
  );

  return result.rows.map((row) => ({
    id: row.id,
    name: row.name,
    estimatedDurationMs: row.estimated_duration_ms,
    deadlineAt: row.deadline_at,
    priority: row.priority,
    submittedAt: row.submitted_at,
    status: row.status,
    startedAt: row.started_at ?? undefined,
    completedAt: row.completed_at ?? undefined,
    attempts: row.attempts,
  }));
}

export async function markJobAsRunning(jobId: string): Promise<void> {
  await pool.query(
    `UPDATE jobs
     SET status = 'RUNNING',
         started_at = CURRENT_TIMESTAMP,
         attempts = attempts + 1
     WHERE id = $1 AND status = 'QUEUED'`,
    [jobId]
  );
}

export async function markJobAsCompleted(jobId: string): Promise<void> {
  await pool.query(
    `UPDATE jobs
     SET status = 'COMPLETED',
         completed_at = CURRENT_TIMESTAMP
     WHERE id = $1 AND status = 'RUNNING'`,
    [jobId]
  );
}
