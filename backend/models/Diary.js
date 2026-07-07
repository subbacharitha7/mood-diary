const mongoose = require("mongoose");

const diarySchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  },

  title: {
    type: String,
    required: true
  },

  content: {
    type: String,
    required: true
  },

  mood: {
    type: String,
    default: "Normal"
  },

  background: {
    type: String,
    default: "Default"
  },

  stickers: {
  type: Array,
  default: []
},

  createdAt: {
    type: Date,
    default: Date.now
  }
});


module.exports = mongoose.model("Diary", diarySchema);