import { getData } from "../utils/localStorage";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

function Applications() {
  const { user } = useContext(AuthContext);

  const apps = getData("applications") || [];
  const jobs = getData("jobs") || [];

  console.log("USER:", user);
  console.log("JOBS:", jobs);
  console.log("APPS:", apps);

  if (!user) {
    return <h3>Please login first</h3>;
  }

  // ================= CLIENT =================
  if (user.role === "client") {
    const clientApps = apps.filter((app) => {
      const job = jobs[app.jobId];
      return job && job.postedBy === user.email;
    });

    return (
      <div>
        <h2>Client Applications</h2>

        {clientApps.length === 0 ? (
          <p>No applications found</p>
        ) : (
          clientApps.map((app, i) => {
            const job = jobs[app.jobId];

            return (
              <div key={i} style={{ border: "1px solid black", margin: 10, padding: 10 }}>
                <h3>{job?.title}</h3>
                <p><strong>Applicant:</strong> {app.userEmail}</p>
                <p><strong>Budget:</strong> {job?.budget}</p>
                <p>{app.appliedAt}</p>
              </div>
            );
          })
        )}
      </div>
    );
  }

  // ================= FREELANCER =================
  if (user.role === "freelancer") {
    const myApps = apps.filter(
      (app) => app.userEmail === user.email
    );

    return (
      <div>
        <h2>Freelancer Applications</h2>

        {myApps.length === 0 ? (
          <p>No applications found</p>
        ) : (
          myApps.map((app, i) => {
            const job = jobs[app.jobId];
            

            return (
              <div key={i} style={{ border: "1px solid blue", margin: 10, padding: 10 }}>
                <h3>{job?.title}</h3>
                <p><strong>Budget:</strong> {job?.budget}</p>
                <p>{app.appliedAt}</p>
              </div>
            );
          })
        )}
      </div>
    );
  }

  return <h3>Invalid role</h3>;
}

export default Applications;