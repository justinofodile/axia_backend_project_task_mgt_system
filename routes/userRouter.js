const express = require("express");
const { createUser, findAllUser } = require("../controllers/userController");
const adminMiddleware = require("../middleware/adminMiddleware");

const userRouter = express.Router();

userRouter
  .post("/create", createUser)

  // Get all users
  .get("/getAllUser", adminMiddleware, findAllUser);
//   .get("/getUser/:id", getUserByID)
//   .put("/update/:id", updateUser)
//   .delete("delete/:id", deleteUser);

module.exports = userRouter;
