// src/pages/Apply.jsx

import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Apply({ jobs, setApplicants }) {
  const navigate = useNavigate();

  const [selectedJob, setSelectedJob] = useState(null);
  const [answers, setAnswers] = useState({});
  const [name, setName] = useState("");

  const handleSelectJob = (title) => {
    const job = jobs.find((j) => j.title === title);
    setSelectedJob(job);
    setAnswers({});
  };

  const calculateScore = () => {
    let total = 0;

    selectedJob.requirements.forEach((r) => {
      const value = answers[r.label];

      if (r.type === "checkbox") {
        if (value) total += r.score;
      }

      if (r.type === "number") {
        if (value === undefined || value === null) return;

        const min = r.min;
        const max = r.max;

        if (value < min) return;

        if (value >= max) {
          total += r.score;
          return;
        }

        const range = max - min;
        const progress = (value - min + 1) / (range + 1);

        total += r.score * progress;
      }
    });

    return Math.min(Math.round(total), 100);
  };

  const submit = () => {
    if (!name || !selectedJob) {
      alert("Complete all fields");
      return;
    }

    const score = calculateScore();

    setApplicants((prev) => [
      ...prev,
      {
        name,
        job: selectedJob.title,
        answers,
        score,
      },
    ]);

    alert("Score: " + score + "%");
  };

  return (
    <div className="container">
      <h1>Job Application</h1>

      <input
        placeholder="Full Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <select onChange={(e) => handleSelectJob(e.target.value)}>
        <option value="">Select Job</option>
        {jobs.map((j, i) => (
          <option key={i}>{j.title}</option>
        ))}
      </select>

      {selectedJob && (
        <div className="card">
          <h3>Requirements</h3>

          {selectedJob.requirements.map((r, i) => (
            <div key={i} style={{ marginBottom: "1rem" }}>
              <label>
                <strong>{r.label}</strong>
              </label>

              {r.type === "checkbox" && (
                <div className="checkbox-label">
                  <input
                    type="checkbox"
                    onChange={(e) =>
                      setAnswers({
                        ...answers,
                        [r.label]: e.target.checked,
                      })
                    }
                  />
                  <span>Yes</span>
                </div>
              )}

              {r.type === "number" && (
                <input
                  type="number"
                  min={r.min}
                  max={r.max}
                  placeholder={`Enter value (${r.min}-${r.max})`}
                  onChange={(e) =>
                    setAnswers({
                      ...answers,
                      [r.label]: Number(e.target.value),
                    })
                  }
                />
              )}
            </div>
          ))}
        </div>
      )}

      <button onClick={submit}>Submit</button>

      <button className="back-button" onClick={() => navigate("/")}>
        Back
      </button>
    </div>
  );
}

export default Apply;