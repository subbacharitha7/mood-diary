import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">📖 Mood Diary</div>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <a href="#features">Features</a>
        <a href="#about">About</a>
        <Link to="/login" className="nav-login">Login</Link>
        <Link to="/register" className="nav-register">Register</Link>
      </div>
    </nav>
  );
}

export default Navbar;