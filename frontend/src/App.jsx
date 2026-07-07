import "./App.css";
import { Routes, Route } from "react-router-dom";
import ProtectedRoute from "./components/ProtectedRoute";
import diaryImage from "./assets/diary.jpg";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";

import Register from "./pages/Register";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import CreateDiary from "./pages/CreateDiary";
import MyDiaries from "./pages/MyDiaries";

import Profile from "./pages/Profile";

import ChangePassword from "./pages/ChangePassword";

function Home() {
  return (
    <div>
      <div
        className="hero"
        style={{ backgroundImage: `url(${diaryImage})` }}
      >
        <div className="overlay">
          <Navbar />
          <Hero />
        </div>
      </div>

      <section className="features-section">
        <h2>Why Mood Diary?</h2>
        <p className="section-subtitle">
          A calm and private place where you can write what your heart feels.
        </p>

        <div className="feature-cards">
          <div className="feature-card">
            <h3>🔒 Private Writing</h3>
            <p>Only you can access your diary pages.</p>
          </div>

          <div className="feature-card">
            <h3>🎨 Mood Themes</h3>
            <p>Select backgrounds based on your feelings.</p>
          </div>

          <div className="feature-card">
            <h3>📖 Real Diary Feel</h3>
            <p>Write daily memories like a real personal diary.</p>
          </div>

          <div className="feature-card">
            <h3>☁️ Saved Safely</h3>
            <p>Your diary pages are stored safely in your account.</p>
          </div>
        </div>
      </section>

      <section className="write-preview">
        <div className="diary-paper">
          <p className="date">Dear Diary,</p>
          <h2>Today I feel...</h2>
          <textarea placeholder="Write your feelings here..."></textarea>

          <div className="mood-row">
            <button>😊 Happy</button>
            <button>😔 Sad</button>
            <button>😌 Calm</button>
            <button>💖 Loved</button>
          </div>

          <button className="save-preview">Save My Page</button>
        </div>
      </section>

      <footer>
        <p>📖 Mood Diary — Your feelings are safe here.</p>
      </footer>
    </div>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/register" element={<Register />} />
      <Route path="/login" element={<Login />} />
      <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
<Route path="/create-diary" element={<ProtectedRoute><CreateDiary /></ProtectedRoute>} />
<Route path="/edit-diary/:id" element={<ProtectedRoute><CreateDiary /></ProtectedRoute>} />
<Route path="/my-diaries" element={<ProtectedRoute><MyDiaries /></ProtectedRoute>} />
<Route
  path="/profile"
  element={
    <ProtectedRoute>
      <Profile />
    </ProtectedRoute>
  }
/>
<Route
  path="/change-password"
  element={
    <ProtectedRoute>
      <ChangePassword />
    </ProtectedRoute>
  }
/>
    </Routes>
  );
}

export default App;