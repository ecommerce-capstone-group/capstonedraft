import { BrowserRouter, Routes, Route, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

import Home from "./pages/Home";
import JobPosting from "./pages/JobPosting";
import Apply from "./pages/Apply";
import Dashboard from "./pages/Dashboard";
import EmployeePortal from "./pages/EmployeePortal";

function Layout({ children }) {
  const navigate = useNavigate();

  return (
    <div className="app">
      <div className="sidebar">
        <h2>Hospital HR</h2>
        <button onClick={() => navigate("/")}>Home</button>
        <button onClick={() => navigate("/jobposting")}>Job Posting</button>
        <button onClick={() => navigate("/apply")}>Apply</button>
        <button onClick={() => navigate("/dashboard")}>Dashboard</button>
        <button onClick={() => navigate("/employee")}>Employee</button>
      </div>

      <div className="main">
        <div className="header">
          Los Baños Doctors Hospital and Medical Center
        </div>

        {children}
      </div>
    </div>
  );
}

function App() {
  const [jobs, setJobs] = useState(() => {
    return JSON.parse(localStorage.getItem("jobs")) || [];
  });

  const [applicants, setApplicants] = useState(() => {
    return JSON.parse(localStorage.getItem("applicants")) || [];
  });

  useEffect(() => {
    localStorage.setItem("jobs", JSON.stringify(jobs));
  }, [jobs]);

  useEffect(() => {
    localStorage.setItem("applicants", JSON.stringify(applicants));
  }, [applicants]);

  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/jobposting" element={<JobPosting jobs={jobs} setJobs={setJobs} />} />
          <Route path="/apply" element={<Apply jobs={jobs} setApplicants={setApplicants} />} />
          <Route path="/dashboard" element={<Dashboard jobs={jobs} applicants={applicants} />} />
          <Route path="/employee" element={<EmployeePortal />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

export default App;