import { useEffect, useState } from "react";
import {
  Activity, CheckCircle2, Clock3, AlertCircle,
  RefreshCw, Cloud, Layers, CalendarClock
} from "lucide-react";
import {
  ResponsiveContainer, PieChart, Pie, Cell, Tooltip
} from "recharts";
import "./App.css";

const API = "http://localhost:3000";

type Job = {
  id: string;
  name: string;
  status: string;
  priority: string;
  estimatedDurationMs: number;
  deadlineAt: string;
  attempts: number;
};

function App() {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [activePage, setActivePage] = useState("Dashboard");

  async function loadJobs() {
    try {
      const response = await fetch(`${API}/jobs`);
      if (!response.ok) throw new Error("Could not load jobs");
      setJobs(await response.json());
      setError("");
    } catch {
      setError("Unable to connect to the backend.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadJobs();
    const timer = setInterval(loadJobs, 5000);
    return () => clearInterval(timer);
  }, []);

  const completed = jobs.filter(j => j.status === "COMPLETED").length;
  const queued = jobs.filter(j => j.status === "QUEUED").length;
  const running = jobs.filter(j => j.status === "RUNNING").length;
  const failed = jobs.filter(j => j.status === "FAILED").length;

  const chartData = [
    { name: "Completed", value: completed, color: "#16a085" },
    { name: "Queued", value: queued, color: "#e5a33d" },
    { name: "Running", value: running, color: "#6478db" },
    { name: "Failed", value: failed, color: "#dc6464" }
  ];

  const stats = [
    { label: "Total Jobs", value: jobs.length, icon: Layers, color: "blue" },
    { label: "Completed", value: completed, icon: CheckCircle2, color: "green" },
    { label: "Queued", value: queued, icon: Clock3, color: "orange" },
    { label: "Failed", value: failed, icon: AlertCircle, color: "red" }
  ];

  return (
    <main className="dashboard">
      <aside className="sidebar">
        <div className="brand"><Cloud size={27}/> <span>Cloud<span className="brand-light">Flow</span></span></div>
        <p className="nav-label">WORKSPACE</p>
        <div className={`nav-item ${activePage === "Dashboard" ? "active" : ""}`} onClick={() => setActivePage("Dashboard")}><Activity size={19}/> Dashboard</div>
        <div className={`nav-item ${activePage === "Batch Jobs" ? "active" : ""}`} onClick={() => setActivePage("Batch Jobs")}><Layers size={19}/> Batch Jobs</div>
        <div className={`nav-item ${activePage === "Scheduler" ? "active" : ""}`} onClick={() => setActivePage("Scheduler")}><CalendarClock size={19}/> Scheduler</div>
        <div className="sidebar-bottom">Deadline-Aware<br/>Cloud Job Scheduler</div>
      </aside>

      <section className="main-content">
        {activePage === "Dashboard" && <>
        <header className="topbar">
          <div>
            <p className="eyebrow">CLOUD COMPUTING / OVERVIEW</p>
            <h1>Dashboard</h1>
            <p className="subtitle">Monitor and manage your cloud batch jobs.</p>
          </div>
          <button className="refresh" onClick={loadJobs}>
            <RefreshCw size={16}/> Refresh
          </button>
        </header>

        {error && <div className="error">{error}</div>}

        <section className="stats-grid">
          {stats.map(item => {
            const Icon = item.icon;
            return (
              <article className="stat-card" key={item.label}>
                <div className={`stat-icon ${item.color}`}><Icon size={21}/></div>
                <p>{item.label}</p>
                <h2>{loading ? "—" : item.value}</h2>
              </article>
            );
          })}
        </section>

        <section className="content-grid">
          <article className="panel chart-panel">
            <div className="panel-heading">
              <div><h3>Job Distribution</h3><p>Current job status overview</p></div>
            </div>
            {jobs.length === 0 ? (
              <div className="empty-chart">No jobs available yet</div>
            ) : (
              <>
                <div className="chart">
                  <ResponsiveContainer width="100%" height={210}>
                    <PieChart>
                      <Pie data={chartData} dataKey="value" nameKey="name" innerRadius={58} outerRadius={83} paddingAngle={4}>
                        {chartData.map(item => <Cell key={item.name} fill={item.color}/>)}
                      </Pie>
                      <Tooltip/>
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                <div className="legend">
                  {chartData.map(item => <span key={item.name}><i style={{background:item.color}}/>{item.name}</span>)}
                </div>
              </>
            )}
          </article>

          <article className="panel scheduler-panel">
            <h3>Scheduler Overview</h3>
            <p>Least Slack Time scheduling</p>
            <div className="scheduler-highlight">
              <Activity size={22}/>
              <div><strong>LST Algorithm</strong><small>Active scheduling strategy</small></div>
            </div>
            <div className="scheduler-row"><span>Running jobs</span><strong>{running}</strong></div>
            <div className="scheduler-row"><span>Queued jobs</span><strong>{queued}</strong></div>
            <div className="scheduler-row"><span>Completed jobs</span><strong>{completed}</strong></div>
            <div className="scheduler-row"><span>Failed jobs</span><strong>{failed}</strong></div>
          </article>
        </section>

        <section className="panel jobs-panel">
          <div className="panel-heading">
            <div><h3>Recent Batch Jobs</h3><p>Live data from your backend</p></div>
            <span className="live"><i/> LIVE</span>
          </div>
          <div className="table-wrap">
            <table>
              <thead><tr><th>JOB NAME</th><th>PRIORITY</th><th>EXECUTION TIME</th><th>DEADLINE</th><th>ATTEMPTS</th><th>STATUS</th></tr></thead>
              <tbody>
                {jobs.map(job => (
                  <tr key={job.id}>
                    <td className="job-name">{job.name}</td>
                    <td><span className={`priority ${job.priority.toLowerCase()}`}>{job.priority}</span></td>
                    <td>{job.estimatedDurationMs / 1000}s</td>
                    <td>{new Date(job.deadlineAt).toLocaleString()}</td>
                    <td>{job.attempts}</td>
                    <td><span className={`status ${job.status.toLowerCase()}`}>{job.status}</span></td>
                  </tr>
                ))}
                {!loading && jobs.length === 0 && <tr><td colSpan={6} className="empty">No jobs found. Submit a job through your API to get started.</td></tr>}
              </tbody>
            </table>
          </div>
        </section>
        <footer>CloudFlow · Deadline-Aware Cloud Batch Job Scheduling</footer>
        </>}

        {activePage === "Batch Jobs" && (
          <section className="panel jobs-panel">
            <h2>All Batch Jobs</h2>
            <p>View all jobs submitted to the scheduler.</p>
            <div className="table-wrap">
              <table>
                <thead>
                  <tr><th>JOB NAME</th><th>PRIORITY</th><th>EXECUTION TIME</th><th>DEADLINE</th><th>ATTEMPTS</th><th>STATUS</th></tr>
                </thead>
                <tbody>
                  {jobs.map(job => (
                    <tr key={job.id}>
                      <td>{job.name}</td>
                      <td>{job.priority}</td>
                      <td>{job.estimatedDurationMs / 1000}s</td>
                      <td>{new Date(job.deadlineAt).toLocaleString()}</td>
                      <td>{job.attempts}</td>
                      <td>{job.status}</td>
                    </tr>
                  ))}
                  {!loading && jobs.length === 0 && <tr><td colSpan={6}>No jobs found.</td></tr>}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {activePage === "Scheduler" && (
          <section className="panel scheduler-panel">
            <h2>Scheduler</h2>
            <p>Active scheduling strategy: Least Slack Time (LST)</p>
            <div className="scheduler-row"><span>Running jobs</span><strong>{running}</strong></div>
            <div className="scheduler-row"><span>Queued jobs</span><strong>{queued}</strong></div>
            <div className="scheduler-row"><span>Completed jobs</span><strong>{completed}</strong></div>
            <div className="scheduler-row"><span>Failed jobs</span><strong>{failed}</strong></div>
            <p>Jobs are selected according to their remaining slack time.</p>
          </section>
        )}
      </section>
    </main>
  );
}

export default App;
