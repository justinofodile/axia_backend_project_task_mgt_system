const express = require("express");
const {
  createTask,
  getAllTask,
  updateTaskByID,
  deleteTaskByID,
} = require("../controllers/taskController");
const authMiddleware = require("../middleware/authMiddleware");

const taskRouter = express.Router();

// Router to create task
taskRouter
  .post("/create", authMiddleware, createTask)

  // Router to get all task by user
  .get("/getAllTaskByUser", authMiddleware, getAllTask)

  // Router to update task by user
  .put("/updateTask/:id", authMiddleware, updateTaskByID)

  // Router to delete task by user
  .delete("/deleteTask/:id", authMiddleware, deleteTaskByID);

module.exports = taskRouter;
