// Load environment variables
require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");

const app = express();
app.use(express.json());
// Database connection
async function dbConnection() {
  try {
    await mongoose.connect(
      process.env.DB_URL || "mongodb://127.0.0.1:27017/ProjectOne",
    );
    console.log("MongoDB connected successfully");
  } catch (err) {
    console.error("MongoDB connection error:", err);
  }
}

dbConnection();
// call schema
const Task = require("./models/Task");

//make a post rout for to do list
app.post("/api/tasks", async (req, res) => {
  try {
    // validation for data come from user
    const title = req.body;
    const task = await Task.create(title);
    res.json({
      success: true,
      msg: "Task created successfully",
      data: task,
    });
  } catch (err) {
    console.error(err);
    res
      .status(500)
      .json({ success: false, msg: "Server error", error: err.message });
  }
});
//get tasks
app.get("/api/tasks", async (req, res) => {
  try {
    const task = await Task.find();
    const count = await Task.countDocuments();
    res.json({
      success: true,
      msg: "Tasks fetched successfully",
      totalTasks: count,
      data: task,
    });
  } catch (err) {
    console.log(err);
  }
});
//delete tasks
app.delete("/api/task/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const task = await Task.findByIdAndDelete(id);
    if (!task) {
      return res.status(404).json({
        success: false,
        msg: "contact not found",
        data: task,
      });
    }
    res.json({
      success: true,
      msg: "task deleted successfully",
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({
      success: false,
      msg: "Server error",
      error: err.message,
    });
  }
});

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`Server running on port ${port}`));
