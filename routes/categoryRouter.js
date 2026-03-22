const express = require("express");
const adminMiddleware = require("../middleware/adminMiddleware");
const createCategory = require("../controllers/categoryController");

const categoryRouter = express.Router();

// Router to create task
categoryRouter.post("/create", adminMiddleware, createCategory);

module.exports = categoryRouter;
