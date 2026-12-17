
export type JobStatus =
  | "QUEUED"
  | "RUNNING"
  | "COMPLETED"
  | "FAILED";

export type JobPriority =
  | "LOW"
  | "MEDIUM"
  | "HIGH";

export interface BatchJob {
  id: string;
  name: string;
  estimatedDurationMs: number;
  deadlineAt: Date;
  priority: JobPriority;
  submittedAt: Date;
  status: JobStatus;
  startedAt?: Date;
  completedAt?: Date;
  attempts: number;
}

export interface CreateJobInput {
  name: string;
  estimatedDurationMs: number;
  deadlineAt: Date;
  priority: JobPriority;
}

