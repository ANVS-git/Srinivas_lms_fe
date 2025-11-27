import { useState } from "react";
import API from "../api/axios";
import "./AuthForm.css";

function RegisterForm({ closeForm }) {
  const [form, setForm] = useState({ username: "", password: "", role: "USER" });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await API.post("/auth/register", form);
      alert("Registration successful!");
      closeForm();
    } catch (error) {
      if (error.response && error.response.data && error.response.data.message) {
        alert(`Registration failed! ${error.response.data.message}`);
      } else {
        alert("Registration failed! Unknown error occurred.");
      }
    }
  };

  return (
    <div className="popup">
      <div className="popup-content">
        <h3>Register</h3>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Username"
            onChange={(e) => setForm({ ...form, username: e.target.value })}
            required
          />
          <input
            type="password"
            placeholder="Password"
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            required
          />
          <select onChange={(e) => setForm({ ...form, role: e.target.value })}>
            <option value="USER">User</option>
          </select>
          <button type="submit">Submit</button>
        </form>
        <button className="close-btn" onClick={closeForm}>
          Close
        </button>
      </div>
    </div>
  );
}

export default RegisterForm;
