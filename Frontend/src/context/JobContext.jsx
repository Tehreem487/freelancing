import { createContext, useState } from "react";
import { getData, setData } from "../utils/localStorage";

export const JobContext = createContext();

export const JobProvider = ({ children }) => {
  const [jobs, setJobs] = useState(getData("jobs") || []);

  const addJob = (job) => {
    const updated = [...jobs, job];
    setJobs(updated);
    setData("jobs", updated);
  };

  const applyJob = (application) => {
    const apps = getData("applications") || [];

    // ❗ Prevent duplicate apply
    const alreadyApplied = apps.some(
      (a) =>
        a.jobId === application.jobId &&
        a.userEmail === application.userEmail
    );

    if (alreadyApplied) {
      alert("You already applied for this job");
      return;
    }

    const updated = [...apps, application];
    setData("applications", updated);
  };

  return (
    <JobContext.Provider value={{ jobs, addJob, applyJob }}>
      {children}
    </JobContext.Provider>
  );
};