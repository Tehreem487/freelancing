import { useEffect } from "react";

function Jobs() {

  useEffect(() => {
    console.log("API URL:", import.meta.env.VITE_API_URL);

    fetch(`${import.meta.env.VITE_API_URL}/`)
      .then(res => res.text())
      .then(data => console.log("Backend:", data))
      .catch(err => console.log("Error:", err));
  }, []);

  return <h2>Jobs Page</h2>;
}

export default Jobs;