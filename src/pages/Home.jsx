import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="container">
      <h1>Los Baños Doctors Hospital and Medical Center</h1>
      <p>Welcome to our HR & Employee Portal</p>
      <div className="flex-row">
        <Link to="/jobposting"><button>Job Posting</button></Link>
        <Link to="/dashboard"><button>Dashboard</button></Link>
        <Link to="/apply"><button>Job Application</button></Link>
        <Link to="/employee"><button>Employee Portal</button></Link>
      </div>
    </div>
  );
}

export default Home;