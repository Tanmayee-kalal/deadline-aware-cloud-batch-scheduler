
CREATE TABLE IF NOT EXISTS jobs (
    id UUID PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    estimated_duration_ms INTEGER NOT NULL,
    deadline_at TIMESTAMP WITH TIME ZONE NOT NULL,
    priority VARCHAR(10) NOT NULL,
    submitted_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    status VARCHAR(20) DEFAULT 'QUEUED',
    started_at TIMESTAMP WITH TIME ZONE,
    completed_at TIMESTAMP WITH TIME ZONE,
    attempts INTEGER DEFAULT 0,

    CHECK (estimated_duration_ms > 0),
    CHECK (priority IN ('LOW', 'MEDIUM', 'HIGH')),
    CHECK (status IN ('QUEUED', 'RUNNING', 'COMPLETED', 'FAILED'))
);

