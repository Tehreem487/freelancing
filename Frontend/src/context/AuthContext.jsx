import { createContext, useState, useEffect } from "react";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  // 🔄 Load user from localStorage (optional but useful)
  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  // ✅ SIGNUP
  const signup = async (formData) => {
    try {
      console.log("Sending signup:", formData);

      const res = await fetch(
        `${import.meta.env.VITE_API_URL}/api/users/signup`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        }
      );

      const data = await res.json();

      console.log("Signup response:", data);

      if (!res.ok) {
        alert(data.error || "Signup failed");
        return false;
      }

      setUser(data);
      localStorage.setItem("user", JSON.stringify(data)); // 🔥 persist user

      return true;
    } catch (err) {
      console.error("Signup error:", err);
      alert("Signup error");
      return false;
    }
  };

  // ✅ LOGIN
  const login = async (email, password) => {
    try {
      console.log("Sending login:", { email, password });

      const res = await fetch(
        `${import.meta.env.VITE_API_URL}/api/users/login`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ email, password }),
        }
      );

      const data = await res.json();

      console.log("Login response:", data);

      if (!res.ok) {
        alert(data.message || "Login failed");
        return false;
      }

      setUser(data);
      localStorage.setItem("user", JSON.stringify(data)); // 🔥 persist user

      return true;
    } catch (err) {
      console.error("Login error:", err);
      alert("Login error");
      return false;
    }
  };

  // ✅ LOGOUT
  const logout = () => {
    setUser(null);
    localStorage.removeItem("user");
  };

  return (
    <AuthContext.Provider value={{ user, signup, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};