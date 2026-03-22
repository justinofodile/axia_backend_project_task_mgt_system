const Task = require("../models/Task");

const createTask = async (req, res) => {
  const { title, description, category, deadline } = req.body;

  try {
    if (!title || !description || !category || !deadline) {
      return res.status(404).json({ message: "Please provide all fields!!!" });
    } else {
      const task = new Task({ ...req.body, user: req.user.id });
      await task.save();
      res.status(200).json({ message: task });
    }
  } catch (error) {
    res.status(500).json({ message: error });
  }
};

// Controller to get all task
const getAllTask = async (req, res) => {
  try {
    const task = await Task.find({ user: req.user.id })
      .populate("user", "-password")
      .populate("category");
    if (!task)
      return res
        .status(201)
        .json({ message: "Unable to get a task. No task available" });
    res.status(200).json({ message: task });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateTaskByID = async (req, res) => {
  try {
    const id = req.params.id;
    const { title, description, status } = req.body;

    // Find task first
    const task = await Task.findById(id);
    if (!task) {
      return res.status(404).json({
        message: `No task with the id of ${id}`,
      });
    }

    // Checking for the owner
    if (task.user.toString() !== req.user.id.toString()) {
      return res.status(403).json({
        message: "You can only update your own task",
      });
    }
    const updatedTask = await Task.findByIdAndUpdate(
      id,
      { title, description, status },
      { new: true },
    );
    if (!updatedTask)
      return res.status(201).json({
        message: `Unable to update any task!!! No post with the id of ${id}`,
      });
    res
      .status(200)
      .json({ message: "Task updated successfully!!!", date: updatedTask });
  } catch (error) {
    res.status(500).json({ message: error });
  }
};
const deleteTaskByID = async (req, res) => {
  try {
    const id = req.params.id;

    // Find task first
    const task = await Task.findById(id);
    if (!task) {
      return res.status(201).json({
        message: `No task with the id of ${id}`,
      });
    }

    // Checking for the owner
    if (task.user.toString() !== req.user.id.toString()) {
      return res.status(403).json({
        message: "You can only delete your own task",
      });
    }
    const deletedTask = await Task.findByIdAndDelete(id);
    if (!deletedTask)
      return res.status(201).json({
        message: `Unable to delete any task!!! No task with the id of ${id}`,
      });
    res.status(200).json({ message: "Task deleted successfully!!!" });
  } catch (error) {
    res.status(500).json({ message: error });
  }
};

module.exports = { createTask, getAllTask, updateTaskByID, deleteTaskByID };
