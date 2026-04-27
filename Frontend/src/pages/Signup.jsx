import { useState, useContext } from "react";
import { AuthContext } from "../context/AuthContext";

function Signup() {
  const { signup } = useContext(AuthContext);

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "client",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.name || !form.email || !form.password) {
      alert("All fields are required");
      return;
    }

    const cleanForm = {
      ...form,
      role: form.role.toLowerCase().trim(),
    };

    // ✅ CALL BACKEND
    const success = await signup(cleanForm);

    if (success) {
      alert("User Registered in MongoDB ✅");
      setForm({
        name: "",
        email: "",
        password: "",
        role: "client",
      });
    } else {
      alert("Signup Failed ❌");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        placeholder="Name"
        value={form.name}
        onChange={(e) =>
          setForm({ ...form, name: e.target.value })
        }
      />

      <input
        placeholder="Email"
        value={form.email}
        onChange={(e) =>
          setForm({ ...form, email: e.target.value })
        }
      />

      <input
        type="password"
        placeholder="Password"
        value={form.password}
        onChange={(e) =>
          setForm({ ...form, password: e.target.value })
        }
      />

      <select
        value={form.role}
        onChange={(e) =>
          setForm({ ...form, role: e.target.value })
        }
      >
        <option value="client">Client</option>
        <option value="freelancer">Freelancer</option>
      </select>

      <button>Signup</button>
    </form>
  );
}

export default Signup;