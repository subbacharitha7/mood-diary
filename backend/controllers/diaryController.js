const Diary = require("../models/Diary");

// Create Diary
const createDiary = async (req, res) => {
  try {
    const { userId, title, content, mood, background, stickers } = req.body;

    const diary = await Diary.create({
      userId,
      title,
      content,
      mood,
      background,
      stickers: stickers || []
    });

    res.status(201).json({
      message: "Diary created successfully",
      diary
    });
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

// Get All Diaries
const getDiaries = async (req, res) => {
  try {
    const { userId } = req.params;

    const diaries = await Diary.find({ userId });

    res.status(200).json(diaries);
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

// Get Single Diary
const getSingleDiary = async (req, res) => {
  try {
    const { id } = req.params;

    const diary = await Diary.findById(id);

    if (!diary) {
      return res.status(404).json({
        message: "Diary not found"
      });
    }

    res.status(200).json(diary);
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

// Delete Diary
const deleteDiary = async (req, res) => {
  try {
    const { id } = req.params;

    const diary = await Diary.findByIdAndDelete(id);

    if (!diary) {
      return res.status(404).json({
        message: "Diary not found"
      });
    }

    res.status(200).json({
      message: "Diary deleted successfully"
    });
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

// Edit Diary
const editDiary = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, content, mood, background, stickers } = req.body;

    const diary = await Diary.findById(id);

    if (!diary) {
      return res.status(404).json({
        message: "Diary not found"
      });
    }

    diary.title = title;
    diary.content = content;
    diary.mood = mood;
    diary.background = background;
    diary.stickers = stickers || [];

    const updatedDiary = await diary.save();

    res.status(200).json({
      message: "Diary updated successfully",
      diary: updatedDiary
    });

  } catch (error) {
    console.log("Edit Diary Error:", error.message);

    res.status(500).json({
      message: error.message
    });
  }
};

module.exports = {
  createDiary,
  getDiaries,
  getSingleDiary,
  deleteDiary,
  editDiary
};