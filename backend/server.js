require("dotenv").config();

const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const userRoutes = require("./routes/userRoutes");

const diaryRoutes = require("./routes/diaryRoutes");

const app = express();

connectDB();

app.use(cors());
app.use(express.json());

app.use("/api/users", userRoutes);
app.use("/api/diaries", diaryRoutes);

app.get("/", (req, res) => {
  res.send("Mood Diary Backend Running");
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});