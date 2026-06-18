import { useState } from "react";
import "./App.css";

function App() {

  const jobs = [
    {
      id: 1,
      title: "Frontend Developer",
      company: "Infosys",
      location: "Chennai",
      description: "React Developer with HTML, CSS and JavaScript skills."
    },
    {
      id: 2,
      title: "Backend Developer",
      company: "TCS",
      location: "Bangalore",
      description: "Node.js and Express developer."
    },
    {
      id: 3,
      title: "Full Stack Developer",
      company: "Wipro",
      location: "Hyderabad",
      description: "MERN Stack developer."
    },
    {
      id: 4,
      title: "Java Developer",
      company: "HCL",
      location: "Chennai",
      description: "Java and Spring Boot developer."
    }
  ];

  const [search, setSearch] = useState("");
  const [location, setLocation] = useState("");
  const [savedJobs, setSavedJobs] = useState([]);

  const saveJob = (job) => {
    if (!savedJobs.find((item) => item.id === job.id)) {
      setSavedJobs([...savedJobs, job]);
    }
  };

  const filteredJobs = jobs.filter(
    (job) =>
      job.title.toLowerCase().includes(search.toLowerCase()) &&
      job.location.toLowerCase().includes(location.toLowerCase())
  );

  return (
    <div className="container">
      <h1>Job Portal</h1>

      <input
        type="text"
        placeholder="Search by Role"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <input
        type="text"
        placeholder="Filter by Location"
        value={location}
        onChange={(e) => setLocation(e.target.value)}
      />

      <h2>Available Jobs</h2>

      {filteredJobs.map((job) => (
        <div className="card" key={job.id}>
          <h3>{job.title}</h3>
          <h4>{job.company}</h4>
          <p>Location: {job.location}</p>
          <p>{job.description}</p>

          <button onClick={() => saveJob(job)}>
            Save Job
          </button>
        </div>
      ))}

      <h2>Saved Jobs</h2>

      {savedJobs.map((job) => (
        <div className="saved" key={job.id}>
          <h3>{job.title}</h3>
          <p>{job.company}</p>
        </div>
      ))}
    </div>
  );
}

export default App;