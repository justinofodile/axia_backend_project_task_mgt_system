const mongoose = require("mongoose");

const TaskSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
    title: {
      type: String,
      required: true,
    },

    description: { type: String },
    category: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Category",
      required: true,
    },
    deadline: { type: Date },
    status: {
      type: String,
      default: "pending",
    },
  },
  { timestamps: true },
);

module.exports = mongoose.model("Task", TaskSchema);
