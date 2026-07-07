import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function MyDiaries() {
  const navigate = useNavigate();
 const [diaries, setDiaries] = useState([]);
const [search, setSearch] = useState("");
  const userId = localStorage.getItem("userId");

  const fetchDiaries = () => {
    const token = localStorage.getItem("token");

fetch(`http://localhost:5000/api/diaries/user/${userId}`, {
  headers: {
    Authorization: `Bearer ${token}`
  }
})
      .then((res) => res.json())
      .then((data) => setDiaries(data))
      .catch((err) => console.log(err));
  };

  useEffect(() => {
    fetchDiaries();
  }, []);

  const deleteDiary = async (id) => {
  const token = localStorage.getItem("token");

  const res = await fetch(
    `http://localhost:5000/api/diaries/${id}`,
    {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`
      }
    }
  );

  const data = await res.json();
  alert(data.message);

  if (res.ok) {
    fetchDiaries();
  }
};

  return (
    <div className="my-diaries-page">
      <h1>My Diaries 📖</h1>

      <input
  className="search-box"
  type="text"
  placeholder="🔍 Search diary..."
  value={search}
  onChange={(e) => setSearch(e.target.value)}
/>
     
      <div className="diary-list">
        {diaries
  .filter((diary) =>
    diary.title.toLowerCase().includes(search.toLowerCase())
  )
  .map((diary) => (
          <div
  className={`diary-card ${
    diary.mood === "Happy"
      ? "happy"
      : diary.mood === "Sad"
      ? "sad"
      : diary.mood === "Angry"
      ? "angry"
      : diary.mood === "Loved"
      ? "loved"
      : "calm"
  }`}
  key={diary._id}
>
            <h2>{diary.title}</h2>
            <p>{diary.content}</p>
            <span>Mood: {diary.mood}</span>

            <div className="saved-stickers">
  {diary.stickers &&
    diary.stickers.map((sticker) => (
      <span
        key={sticker.id}
        className="saved-sticker"
        style={{
          left: `${sticker.x}px`,
          top: `${sticker.y}px`
        }}
      >
        {sticker.emoji}
      </span>
    ))}
</div>

            <p className="diary-date">
  {new Date(diary.createdAt).toLocaleString()}
</p>

            <div className="diary-actions">
              <button
  className="edit-btn"
  onClick={() => navigate(`/edit-diary/${diary._id}`)}
>
  Edit
</button>
              <button
                className="delete-btn"
                onClick={() => deleteDiary(diary._id)}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default MyDiaries;