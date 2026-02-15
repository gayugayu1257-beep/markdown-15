import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/login.css";

export default function Login() {
  // 👇 DEFAULT VALUES
  const [user, setUser] = useState("admin");
  const [pass, setPass] = useState("1234");

  const navigate = useNavigate();

  const handleLogin = () => {
    if (user === "admin" && pass === "1234") {
      localStorage.setItem("isLoggedIn", "true");
      navigate("/editor");
    } else {
      alert("Wrong credentials 😅");
    }
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <h2>Admin Login</h2>

        <input
          type="text"
          value={user}
          onChange={(e) => setUser(e.target.value)}
        />

        <input
          type="password"
          value={pass}
          onChange={(e) => setPass(e.target.value)}
        />

        <button onClick={handleLogin}>Login</button>
      </div>
    </div>
  );
}
