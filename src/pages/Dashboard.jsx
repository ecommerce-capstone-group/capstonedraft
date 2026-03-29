import { useNavigate } from "react-router-dom";

function Dashboard({ jobs, applicants }) {
  const navigate = useNavigate();

  return (
    <div className="container">
      <h1>HR Dashboard</h1>

      <h2>Applicants</h2>

      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Job</th>
            <th>Score</th>
          </tr>
        </thead>

        <tbody>
          {applicants.map((a, i) => (
            <tr key={i}>
              <td>{a.name}</td>
              <td>{a.job}</td>
              <td>
                <div className="progress">
                  <div
                    className="progress-bar"
                    style={{ width: `${a.score}%` }}
                  ></div>
                </div>
                {a.score}%
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <h2 style={{ marginTop: "2rem" }}>Job Listings</h2>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "1rem" }}>
        {jobs.map((job, i) => (
          <div
            key={i}
            style={{
              background: "#fff",
              padding: "1rem",
              borderRadius: "10px",
              boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
              borderLeft: "5px solid #1976d2"
            }}
          >
            <h3 style={{ marginBottom: "0.5rem" }}>{job.title}</h3>

            <div style={{ fontSize: "0.9rem", color: "#555" }}>
              {job.requirements.map((r, j) => (
                <div key={j} style={{ marginBottom: "6px" }}>
                  <strong>{r.label}</strong><br />
                  <span>
                    {r.type === "checkbox"
                      ? "Requirement: Yes/No"
                      : `Range: ${r.min} - ${r.max}`}
                  </span>
                  <br />
                  <span style={{ color: "#1976d2", fontWeight: "bold" }}>
                    {r.score}%
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <button style={{ marginTop: "2rem" }} onClick={() => navigate("/")}>
        Back
      </button>
    </div>
  );
}

export default Dashboard;