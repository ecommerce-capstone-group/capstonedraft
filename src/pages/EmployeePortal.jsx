import { useState } from "react";
import { useNavigate } from "react-router-dom";

function EmployeePortal() {
  const navigate = useNavigate();
  const [form, setForm] = useState("");

  const renderForm = () => {
    switch (form) {
      case "leave":
        return (
          <div className="card">
            <h3>Leave Application</h3>
            <input type="date" />
            <input type="date" />
            <textarea placeholder="Reason"></textarea>
            <button>Submit</button>
          </div>
        );

      case "loan":
        return (
          <div className="card">
            <h3>Loan Request</h3>
            <input placeholder="Amount" />
            <textarea placeholder="Purpose"></textarea>
            <button>Submit</button>
          </div>
        );

      case "overtime":
        return (
          <div className="card">
            <h3>Overtime Request</h3>
            <input placeholder="Hours" />
            <textarea placeholder="Reason"></textarea>
            <button>Submit</button>
          </div>
        );

      case "certificate":
        return (
          <div className="card">
            <h3>Certificate Request</h3>
            <input placeholder="Name" />
            <select>
              <option>Employment</option>
              <option>Salary</option>
            </select>
            <button>Submit</button>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="container">
      <h1>Employee Portal</h1>

      <div className="flex-row">
        <button onClick={() => setForm("leave")}>Leave</button>
        <button onClick={() => setForm("loan")}>Loan</button>
        <button onClick={() => setForm("overtime")}>Overtime</button>
        <button onClick={() => setForm("certificate")}>Certificate</button>
      </div>

      {renderForm()}

      <button className="back-button" onClick={() => navigate("/")}>
        Back
      </button>
    </div>
  );
}

export default EmployeePortal;