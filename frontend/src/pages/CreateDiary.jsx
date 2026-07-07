import { useEffect, useState, useRef } from "react";
import { useNavigate, useParams } from "react-router-dom";

const themes = [
  { name: "Pink Sky", category: "pink flowers calm", image: "https://images.unsplash.com/photo-1522748906645-95d8adfd52c7?q=80&w=1600" },
  { name: "Cherry Blossom", category: "pink flowers nature blossom", image: "https://images.unsplash.com/photo-1522383225653-ed111181a951?q=80&w=1600" },
  { name: "Rose Garden", category: "flowers romantic love", image: "https://images.unsplash.com/photo-1490750967868-88aa4486c946?q=80&w=1600" },
  { name: "Nature Forest", category: "nature forest trees green", image: "https://images.unsplash.com/photo-1448375240586-882707db888b?q=80&w=1600" },
  { name: "Beach Day", category: "beach ocean travel summer sunny", image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1600" },
  { name: "Night Sky", category: "night stars moon dark space", image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=1600" },
  { name: "Doctor Visit", category: "doctor hospital health medicine", image: "https://images.unsplash.com/photo-1584515933487-779824d29309?q=80&w=1600" },
  { name: "Books", category: "books study college library academic", image: "https://images.unsplash.com/photo-1519682337058-a94d519337bc?q=80&w=1600" },
  { name: "Cafe", category: "cafe coffee friends aesthetic warm", image: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?q=80&w=1600" },
  { name: "Birthday", category: "birthday celebration party cake happy", image: "https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?q=80&w=1600" },
  { name: "Rain Window", category: "rain sad calm cozy window dark", image: "https://images.unsplash.com/photo-1501691223387-dd0500403074?q=80&w=1600" },
  { name: "Mountains", category: "nature mountains lake blue", image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=1600" }
];

const emojisList = ["😀", "😊", "😍", "🥰", "😔", "😭", "😡", "😌", "❤️", "💖", "🌸", "🌙", "⭐", "☕", "📚"];

const stickerList = ["🌳", "🌸", "❤️", "⭐", "🦋", "📚", "☕", "🩺", "🎂", "🌙"];

function CreateDiary() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [mood, setMood] = useState("Happy");
  const [background, setBackground] = useState("Pink Sky");
  const [customImage, setCustomImage] = useState("");
  const [search, setSearch] = useState("");
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const [showStickerPicker, setShowStickerPicker] = useState(false);
  const [previewMode, setPreviewMode] = useState(false);
  const [stickers, setStickers] = useState([]);
  const [draggingSticker, setDraggingSticker] = useState(null);

  const navigate = useNavigate();
  const { id } = useParams();
  const userId = localStorage.getItem("userId");
  const token = localStorage.getItem("token");
  const textareaRef = useRef(null);

  const selectedTheme =
  themes.find((theme) => theme.name === background) || themes[0];

const backgroundImage =
  customImage || selectedTheme.image;

  const filteredThemes = themes.filter(
    (theme) =>
      theme.name.toLowerCase().includes(search.toLowerCase()) ||
      theme.category.toLowerCase().includes(search.toLowerCase())
  );

  useEffect(() => {
    if (id) {
      fetch(`http://localhost:5000/api/diaries/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      })
        .then((res) => res.json())
        .then((data) => {
  setTitle(data.title);
  setContent(data.content);
  setMood(data.mood);

  if (
    data.background &&
    data.background.startsWith("data:image")
  ) {
    setCustomImage(data.background);
  } else {
    setBackground(data.background || "Pink Sky");
  }

  setStickers(data.stickers || []);
});
    }
  }, [id, token]);

  const insertEmoji = (emoji) => {
    const textarea = textareaRef.current;
    if (!textarea) return;

    const startPos = textarea.selectionStart;
    const endPos = textarea.selectionEnd;

    const updatedContent =
      content.substring(0, startPos) + emoji + content.substring(endPos);

    setContent(updatedContent);

    setTimeout(() => {
      textarea.focus();
      textarea.setSelectionRange(
        startPos + emoji.length,
        startPos + emoji.length
      );
    }, 0);
  };

  const insertSticker = (sticker) => {
  
  setStickers([
    ...stickers,
    {
      id: Date.now(),
      emoji: sticker,
      x: 100,
      y: 100
    }
  ]);

  setShowStickerPicker(false);
};
const startDrag = (id) => {
  setDraggingSticker(id);
};

const dragSticker = (e) => {
  if (!draggingSticker) return;

  const area = e.currentTarget.getBoundingClientRect();

  const x = e.clientX - area.left;
  const y = e.clientY - area.top;

  setStickers((prevStickers) =>
    prevStickers.map((sticker) =>
      sticker.id === draggingSticker
        ? { ...sticker, x, y }
        : sticker
    )
  );
};

const stopDrag = () => {
  setDraggingSticker(null);
};
  const saveDiary = async () => {
    if (!title.trim() || !content.trim()) {
      alert("Please enter title and diary content.");
      return;
    }

    const url = id
      ? `http://localhost:5000/api/diaries/${id}`
      : "http://localhost:5000/api/diaries/create";

    const method = id ? "PUT" : "POST";

    

    
    const res = await fetch(url, {
      method,
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`
      },
     body: JSON.stringify({
  userId,
  title,
  content,
  mood,
  background: customImage || background,
  stickers
})
    });

    const data = await res.json();

    if (!res.ok) {
      alert(data.message);
      return;
    }

    alert(id ? "Diary updated successfully" : "Diary saved successfully");
    navigate("/my-diaries");
  };

  return (
    <div className={previewMode ? "canva-diary-page preview-mode" : "canva-diary-page"}>
      <div className="diary-main-panel">
        <div className="diary-top">
          <div>
            <h1>{id ? "Edit Diary" : "Create Diary"}</h1>
            <p>Write your thoughts, feelings and memories</p>
          </div>

          <button type="button" onClick={saveDiary}>
            {id ? "Update Diary" : "Save Diary"}
          </button>
        </div>

        <div className="diary-form-row">
          <div>
            <label>Title</label>
            <input
              type="text"
              placeholder="Give your diary a title..."
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>

          <div>
            <label>Mood</label>
            <select value={mood} onChange={(e) => setMood(e.target.value)}>
              <option>Happy</option>
              <option>Sad</option>
              <option>Calm</option>
              <option>Angry</option>
              <option>Loved</option>
            </select>
          </div>
        </div>

       <div
  className="canva-writing-area"
  onMouseMove={dragSticker}
  onMouseUp={stopDrag}
  onMouseLeave={stopDrag}
  style={{
    backgroundImage: `url(${backgroundImage})`
  }}
>
          {stickers.map((sticker) => (
  <div
    key={sticker.id}
    className="movable-sticker"
    style={{
      left: `${sticker.x}px`,
      top: `${sticker.y}px`
    }}
    onMouseDown={() => startDrag(sticker.id)}
  >
    {sticker.emoji}
  </div>
))}
          <textarea
            ref={textareaRef}
            placeholder="Dear Diary..."
            value={content}
            onChange={(e) => setContent(e.target.value)}
          ></textarea>

          {showEmojiPicker && (
            <div className="emoji-picker-popup">
              <div className="emoji-picker-header">
                <h3>Select Emoji</h3>
                <button
                  type="button"
                  onClick={() => setShowEmojiPicker(false)}
                >
                  ×
                </button>
              </div>

              <div className="emoji-grid-container">
                {emojisList.map((emoji, idx) => (
                  <button
                    type="button"
                    key={idx}
                    className="emoji-item-btn"
                    onClick={() => insertEmoji(emoji)}
                  >
                    {emoji}
                  </button>
                ))}
              </div>
            </div>
          )}

          {showStickerPicker && (
            <div className="emoji-picker-popup sticker-popup">
              <div className="emoji-picker-header">
                <h3>Select Sticker</h3>
                <button
                  type="button"
                  onClick={() => setShowStickerPicker(false)}
                >
                  ×
                </button>
              </div>

              <div className="emoji-grid-container">
                {stickerList.map((sticker, idx) => (
                  <button
                    type="button"
                    key={idx}
                    className="emoji-item-btn"
                    onClick={() => insertSticker(sticker)}
                  >
                    {sticker}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="diary-bottom-tools">
          <label className="upload-btn">
  🖼️ Upload
  <input
    type="file"
    accept="image/*"
    hidden
    onChange={(e) => {
      const file = e.target.files[0];

      if (file) {
  const reader = new FileReader();

  reader.onloadend = () => {
    setCustomImage(reader.result);
  };

  reader.readAsDataURL(file);
}
    }}
  />
</label>
          <button
            type="button"
            className={showEmojiPicker ? "active-tool" : ""}
            onClick={() => {
              setShowEmojiPicker(!showEmojiPicker);
              setShowStickerPicker(false);
            }}
          >
            😊 Emojis
          </button>

          <button
            type="button"
            className={showStickerPicker ? "active-tool" : ""}
            onClick={() => {
              setShowStickerPicker(!showStickerPicker);
              setShowEmojiPicker(false);
            }}
          >
            🌸 Stickers
          </button>

         

          <button
  type="button"
  onClick={() => setPreviewMode(!previewMode)}
>
  {previewMode ? "✏️ Edit" : "👁️ Preview"}
</button>
        </div>
      </div>

      <div className="theme-side-panel">
        <h2>Choose Background / Theme</h2>
        <p>Search and choose the perfect background for your diary</p>

        <input
          className="theme-search"
          type="text"
          placeholder="Search themes... e.g. nature, beach, doctor"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <div className="theme-tags">
          <button type="button" onClick={() => setSearch("")}>All</button>
          <button type="button" onClick={() => setSearch("nature")}>🌿 Nature</button>
          <button type="button" onClick={() => setSearch("beach")}>🌊 Beach</button>
          <button type="button" onClick={() => setSearch("night")}>🌙 Night</button>
          <button type="button" onClick={() => setSearch("flowers")}>🌸 Flowers</button>
          <button type="button" onClick={() => setSearch("doctor")}>🩺 Doctor</button>
        </div>

        <p className="theme-result-text">
          Showing {filteredThemes.length} results
        </p>

        <div className="theme-grid">
          {filteredThemes.map((theme) => (
            <div
              key={theme.name}
              className={`theme-item ${
                background === theme.name ? "theme-selected" : ""
              }`}
              onClick={() => setBackground(theme.name)}
            >
              <img src={theme.image} alt={theme.name} />
              <span>{theme.name}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default CreateDiary;