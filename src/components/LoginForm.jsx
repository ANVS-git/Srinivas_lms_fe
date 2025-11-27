import { useState } from "react";
import API from "../api/axios";
import "./AuthForm.css";


function LoginForm({ closeForm }) {
  const [form, setForm] = useState({ username: "", password: "" });

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await API.post("/auth/login", form);

      const token = res.data.data.token; 
      const user=res.data.data.User;
      const role = user.role;   
      const username = form.username;
      const userId = user.id;

      localStorage.setItem("token", token);
      localStorage.setItem("role", role);
      localStorage.setItem("username", username);
      localStorage.setItem("userId", userId);

      alert("Login successful!");

      if (role === "ROLE_ADMIN") {
        window.location.href = "/admin";  
      } else if (role === "ROLE_USER") {
        window.location.href = "/user";   
      } else {
        alert("Unknown role. Cannot redirect.");
      }

    } catch {
      alert("Invalid credentials!");
    }
  };

  return (
    <div className="popup">
      <div className="popup-content">
        <h3>Login</h3>
        <form onSubmit={handleLogin}>
          <input
            type="text"
            placeholder="Username"
            value={form.username}
            onChange={(e) => setForm({ ...form, username: e.target.value })}
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            required
          />
          <button type="submit">Login</button>
        </form>
        <button className="close-btn" onClick={closeForm}>Close</button>
      </div>
    </div>
  );
}

export default LoginForm;
