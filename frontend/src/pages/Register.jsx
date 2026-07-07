import { useState } from "react";
import { Link } from "react-router-dom";
import loginImage from "../assets/login.jpg";

function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const registerUser = async () => {

    if (!name.trim() || !email.trim() || !password.trim()) {
  alert("Please fill all fields.");
  return;
}

if (password.length < 6) {
  alert("Password must be at least 6 characters.");
  return;
}
    const res = await fetch("http://localhost:5000/api/users/register", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ name, email, password })
    });

    const data = await res.json();
    if (!res.ok) {
  alert(data.message);
  return;
}

alert("Registration successful");
  };

  return (
    <div className="register-container">
      <div className="register-box">
        <div
          className="register-image"
          style={{ backgroundImage: `url(${loginImage})` }}
        ></div>

        <div className="register-form">
          <div className="register-icon">📖</div>

          <h1>Create Account</h1>
          <p className="form-subtitle">Start your journey of self-reflection</p>

          <input
            type="text"
            placeholder="Full Name"
            onChange={(e) => setName(e.target.value)}
          />

          <input
            type="email"
            placeholder="Email"
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            onChange={(e) => setPassword(e.target.value)}
          />

          <button onClick={registerUser}>Register</button>

          <p className="switch-text">
            Already have an account? <Link to="/login">Login</Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Register;