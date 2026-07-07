import { Link, useNavigate } from "react-router-dom";

function Dashboard() {
  const userName = localStorage.getItem("userName");
  const userEmail = localStorage.getItem("userEmail");
  const navigate = useNavigate();

 const logout = () => {
  const confirmLogout = window.confirm(
    "Are you sure you want to logout?"
  );

  if (confirmLogout) {
    localStorage.clear();
    navigate("/login");
  }
};
  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1>Hello, {userName} 👋</h1>
        <p>{userEmail}</p>
<p className="dashboard-quote">
  "Every day is a new page to write your story."
</p>
      </div>
      

      <div className="dashboard-cards">
        <Link to="/create-diary" className="dashboard-card">
          <h2>📝 New Diary</h2>
          <p>Write your feelings today.</p>
        </Link>

        <Link to="/my-diaries" className="dashboard-card">
          <h2>📖 My Diaries</h2>
          <p>View and manage saved pages.</p>
        </Link>

        <Link to="/profile" className="dashboard-card profile-card-link">
          <h2>👤 Profile</h2>
          <p>View your account details.</p>
        </Link>

        <Link to="/change-password" className="dashboard-card">
  <h2>🔐 Change Password</h2>
  <p>Update your account password safely.</p>
</Link>

        <button className="dashboard-card logout-card" onClick={logout}>
          <h2>🚪 Logout</h2>
          <p>Leave your diary safely.</p>
        </button>
      </div>
    </div>
  );
}

export default Dashboard;