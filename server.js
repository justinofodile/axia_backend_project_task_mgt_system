require("dotenv").config();
const express = require("express");
const connectDB = require("./config/db");
const userRouter = require("./routes/userRouter");
const authRouter = require("./routes/authRouter");
const taskRouter = require("./routes/taskRouter");
const cookieParser = require("cookie-parser");
const categoryRouter = require("./routes/categoryRouter");
//const tress = //
connectDB();

const app = express();
const port = process.env.PORT || 4000;
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
// app.use("/api/v1/auth");
// app.use("/api/v1/task");

app.use("/api/users", userRouter);
app.use("/api/user", authRouter);
app.use("/api/tasks", taskRouter);
app.use("/api/category", categoryRouter);

app.listen(port, () => {
  console.log(`Listening on port ${port}`);
});
