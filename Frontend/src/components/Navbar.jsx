import { Link } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

function Navbar() {
  const { user, logout } = useContext(AuthContext);

  return (
    <nav>
      <Link to="/">Jobs</Link>

      {/* Client Only */}
      {user?.role === "client" && (
        <Link to="/post">Post Job</Link>
      )}

      {/* Freelancer Only */}
      {user?.role === "freelancer" && (
        <Link to="/applications">Applications</Link>
      )}

      {/* Logged In */}
      {user ? (
        <>
          <Link to="/dashboard">Dashboard</Link>
          <span style={{ color: "white" }}>Hi, {user.name}</span>
          <button onClick={logout}>Logout</button>
        </>
      ) : (
        <>
          <Link to="/login">Login</Link>
          <Link to="/signup">Signup</Link>
        </>
      )}
    </nav>
  );
}

export default Navbar;