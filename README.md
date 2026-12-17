# Deadline-Aware Scheduling for Cloud Batch Jobs

A cloud batch job scheduling prototype that uses the **Least Slack Time (LST)** algorithm to select jobs based on their deadlines and estimated execution durations.

## Project Overview

This project demonstrates deadline-aware scheduling, sequential job execution, failure recovery and job monitoring through a web dashboard.

The scheduler calculates the slack time of each queued job and selects the job with the lowest slack time.

## Scheduling Algorithm

**Least Slack Time (LST)**

Slack Time = Deadline - Current Time - Estimated Execution Duration

The job with the lowest slack time is selected first.

Tie-breaking rules:
1. Higher priority: HIGH, MEDIUM, LOW.
2. Earlier submission time.

## Features

- Job submission and tracking through REST APIs.
- Least Slack Time scheduling.
- Sequential job execution.
- Job status monitoring.
- Simulated failure and retry handling.
- Maximum of three execution attempts.
- Dashboard with job statistics and charts.
- Docker Compose-based local setup.

## Technology Stack

| Component | Technology |
|---|---|
| Frontend | React, Vite, TypeScript |
| Backend | Node.js, Express, TypeScript |
| Database | PostgreSQL 16 |
| Containerization | Docker, Docker Compose |
| Charts | Recharts |

## Project Structure

```text
deadline-aware-scheduler/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   ├── modules/
│   │   ├── types/
│   │   └── server.ts
│   └── docker-compose.yml
├── dashboard/
│   ├── src/
│   ├── public/
│   └── Dockerfile
└── .gitignore

