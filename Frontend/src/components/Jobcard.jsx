import { useContext, useState } from "react";
import { JobContext } from "../context/JobContext";

function Jobs() {
  const { jobs, applyJob } = useContext(JobContext);
  const [search, setSearch] = useState("");

  const filtered = jobs.filter((j) =>
    j.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <input
        placeholder="Search Job"
        onChange={(e) => setSearch(e.target.value)}
      />

      {filtered.map((job, i) => (
        <div key={i}>
          <h3>{job.title}</h3>
          <p>{job.description}</p>
          <p>{job.budget}</p>

          <button
            onClick={() =>
              applyJob({ jobId: i, appliedAt: new Date() })
            }
          >
            Apply
          </button>
        </div>
      ))}
    </>
  );
}

export default Jobs;