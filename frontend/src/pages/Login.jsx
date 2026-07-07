import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const loginUser = async () => {
    if (!email.trim() || !password.trim()) {
      alert("Please enter email and password.");
      return;
    }

    const res = await fetch("http://localhost:5000/api/users/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ email, password })
    });

    const data = await res.json();

    if (!res.ok) {
  alert(data.message);
  return;
}

alert("Login successful");

    if (res.ok) {
      localStorage.setItem("token", data.token);
      localStorage.setItem("userId", data.user._id);
      localStorage.setItem("userName", data.user.name);

      localStorage.setItem("userEmail", data.user.email);

      navigate("/dashboard");
    }
  };

  return (
    <div className="register-container">
      <div className="register-box">
        <div
          className="register-image"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1455390582262-044cdead277a?q=80&w=1600')"
          }}
        ></div>

        <div className="register-form">
          <div className="register-icon">🔐</div>

          <h1>Welcome Back</h1>

          <p className="form-subtitle">
            Login to your private diary
          </p>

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

          <button onClick={loginUser}>
            Login
          </button>

          <p className="switch-text">
            New here? <Link to="/register">Create account</Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;