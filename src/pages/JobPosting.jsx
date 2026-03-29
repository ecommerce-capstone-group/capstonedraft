import { useState } from "react";
import { useNavigate } from "react-router-dom";

function JobPosting({ jobs, setJobs }) {
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [requirements, setRequirements] = useState([]);

  const [type, setType] = useState("checkbox");
  const [label, setLabel] = useState("");
  const [score, setScore] = useState("");
  const [min, setMin] = useState("");
  const [max, setMax] = useState("");

  const addRequirement = () => {
    if (!label || !score) return;

    const newReq =
      type === "checkbox"
        ? { type, label, score: Number(score) }
        : {
            type,
            label,
            score: Number(score),
            min: Number(min),
            max: Number(max),
          };

    setRequirements([...requirements, newReq]);

    setLabel("");
    setScore("");
    setMin("");
    setMax("");
  };

  const saveJob = () => {
    if (!title || requirements.length === 0) {
      alert("Complete job first");
      return;
    }

    setJobs([...jobs, { title, requirements }]);

    setTitle("");
    setRequirements([]);

    alert("Job saved!");
  };

  return (
    <div className="container">
      <h1>Job Posting</h1>

      <input
        placeholder="Job Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <h2>Add Requirement</h2>

      <select value={type} onChange={(e) => setType(e.target.value)}>
        <option value="checkbox">Checkbox (Yes/No)</option>
        <option value="number">Number Range</option>
      </select>

      <input
        placeholder="Requirement Name (e.g. RN License)"
        value={label}
        onChange={(e) => setLabel(e.target.value)}
      />

      <input
        type="number"
        placeholder="Score %"
        value={score}
        onChange={(e) => setScore(e.target.value)}
      />

      {type === "number" && (
        <div className="flex-row">
          <input
            type="number"
            placeholder="Min"
            value={min}
            onChange={(e) => setMin(e.target.value)}
          />
          <input
            type="number"
            placeholder="Max"
            value={max}
            onChange={(e) => setMax(e.target.value)}
          />
        </div>
      )}

      <button onClick={addRequirement}>Add Requirement</button>

      <div className="card">
        {requirements.map((r, i) => (
          <div key={i}>
            <strong>{r.label}</strong> —{" "}
            {r.type === "checkbox"
              ? "Yes/No"
              : `${r.min}-${r.max}`} ({r.score}%)
          </div>
        ))}
      </div>

      <button onClick={saveJob}>Save Job</button>

      <button className="back-button" onClick={() => navigate("/")}>
        Back
      </button>
    </div>
  );
}

export default JobPosting;