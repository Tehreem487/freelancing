import { useState, useContext } from "react";
import { AuthContext } from "../context/AuthContext";

function PostJob() {
  const { user } = useContext(AuthContext);

  const [job, setJob] = useState({
    title: "",
    description: "",
    budget: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    // 🔒 Check login
    if (!user) {
      alert("Please login first");
      return;
    }

    // 🧪 Validation
    if (!job.title || !job.description || !job.budget) {
      alert("All fields are required");
      return;
    }

    try {
      const res = await fetch(
        `${import.meta.env.VITE_API_URL}/api/projects`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            title: job.title,
            description: job.description,
            budget: Number(job.budget),
            postedBy: user._id, // 🔥 IMPORTANT (not email)
          }),
        }
      );

      const data = await res.json();

      if (!res.ok) {
        alert("Failed to post job");
        console.error(data);
        return;
      }

      alert("Job Posted Successfully ✅");

      // 🔄 Reset form
      setJob({
        title: "",
        description: "",
        budget: "",
      });

    } catch (err) {
      console.error(err);
      alert("Error posting job");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        placeholder="Title"
        value={job.title}
        onChange={(e) => setJob({ ...job, title: e.target.value })}
      />

      <textarea
        placeholder="Description"
        value={job.description}
        onChange={(e) => setJob({ ...job, description: e.target.value })}
      />

      <input
        placeholder="Budget"
        value={job.budget}
        onChange={(e) => setJob({ ...job, budget: e.target.value })}
      />

      <button type="submit">Post Job</button>
    </form>
  );
}

export default PostJob;