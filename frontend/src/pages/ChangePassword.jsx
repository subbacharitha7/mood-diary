import { useState } from "react";
import { useNavigate } from "react-router-dom";

function ChangePassword() {
  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");

  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const updatePassword = async () => {
    if (!oldPassword || !newPassword) {
      alert("Please fill all fields.");
      return;
    }

    if (newPassword.length < 6) {
      alert("Password must be at least 6 characters.");
      return;
    }

    const res = await fetch(
      "http://localhost:5000/api/users/change-password",
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({
          oldPassword,
          newPassword
        })
      }
    );

    const data = await res.json();

    if (!res.ok) {
      alert(data.message);
      return;
    }

    alert("Password changed successfully.");
    navigate("/profile");
  };

  return (
    <div className="profile-page">
      <div className="profile-card-ui">
        <h1>🔐 Change Password</h1>

        <input
          type="password"
          placeholder="Old Password"
          value={oldPassword}
          onChange={(e) => setOldPassword(e.target.value)}
        />

        <br /><br />

        <input
          type="password"
          placeholder="New Password"
          value={newPassword}
          onChange={(e) => setNewPassword(e.target.value)}
        />

        <br /><br />

        <button
          className="change-password-btn"
          onClick={updatePassword}
        >
          Update Password
        </button>
      </div>
    </div>
  );
}

export default ChangePassword;