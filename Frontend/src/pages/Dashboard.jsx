import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { JobContext } from "../context/JobContext";
import { getData } from "../utils/localStorage";

function Dashboard() {
  const { user } = useContext(AuthContext);
  const { jobs } = useContext(JobContext);

  const applications = getData("applications");

  if (!user) {
    return <h2>Please login first</h2>;
  }

  return (
    <div>
      <h2>Dashboard</h2>
      <p>Welcome, {user.name}</p>

      {/* CLIENT DASHBOARD */}
      {user.role === "client" && (
        <>
          <h3>Your Posted Jobs</h3>

          {jobs
            .filter((job) => job.postedBy === user.email)
            .map((job, i) => (
              <div key={i} style={{ border: "1px solid #000", margin: "10px", padding: "10px" }}>
                <h4>{job.title}</h4>
                <p>{job.description}</p>
                <p>Budget: {job.budget}</p>

                {/* Show applicants */}
                <h5>Applications:</h5>
                {applications
                  .filter((a) => a.jobId === i)
                  .map((a, idx) => (
                    <p key={idx}>{a.userEmail}</p>
                  ))}
              </div>
            ))}
        </>
      )}

      {/* FREELANCER DASHBOARD */}
      {user.role === "freelancer" && (
        <>
          <h3>Your Applications</h3>

          {applications
            .filter((a) => a.userEmail === user.email)
            .map((a, i) => {
              const job = jobs[a.jobId];

              return (
                <div key={i} style={{ border: "1px solid blue", margin: "10px", padding: "10px" }}>
                  <h4>{job?.title}</h4>
                  <p>{job?.description}</p>
                  <p>Budget: {job?.budget}</p>
                  <p>Applied At: {a.appliedAt}</p>
                </div>
              );
            })}
        </>
      )}
    </div>
  );
}

export default Dashboard;