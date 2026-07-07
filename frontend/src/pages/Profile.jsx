import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function Profile() {
  const [totalDiaries, setTotalDiaries] = useState(0);

  const userName = localStorage.getItem("userName");
  const userEmail = localStorage.getItem("userEmail");
  const userId = localStorage.getItem("userId");
  const token = localStorage.getItem("token");

  useEffect(() => {
    fetch(`http://localhost:5000/api/diaries/user/${userId}`, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    })
      .then((res) => res.json())
      .then((data) => setTotalDiaries(data.length));
  }, [userId, token]);

  return (
    <div className="profile-page">
      <div className="profile-card-ui">
        <div className="profile-avatar">👤</div>

        <h1>{userName}</h1>
        <p className="profile-subtitle">Mood Diary Member</p>

        <p className="profile-email">{userEmail}</p>

        <div className="profile-info">
          <div>
            <span>Total Diaries</span>
            <h2>{totalDiaries}</h2>
          </div>

          <div>
            <span>Status</span>
            <h2>Active</h2>
          </div>
        </div>

        <p className="profile-id">
          <strong>User ID:</strong> {userId}
        </p>

        <div className="profile-buttons">
  <Link to="/change-password" className="change-password-btn">
    Change Password
  </Link>

  <Link to="/dashboard" className="back-dashboard">
    Back to Dashboard
  </Link>
</div>
      </div>
    </div>
  );
}

export default Profile;