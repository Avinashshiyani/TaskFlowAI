const express = require("express");
const router = express.Router();
const authMiddleWare = require("../middleware/authMiddleware");
const Task = require("../models/Task");

// for fetching the task
router.get("/gettasks", authMiddleWare, async (req, res) => {
  try {
    const tasks = await Task.find({ userId: req.user.id });
    return res.json({ data: tasks });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// for creating the tasks
router.post("/create", authMiddleWare, async (req, res) => {
  try {
    const { title, description, status, priority, userId } = req.body;
    if (!title) {
      return res.status(400).json({ message: "fileds are required" });
    } else {
      const task = await Task.create({
        title,
        description,
        status,
        priority,
        userId: req.user.id,
      });
      res.status(201).json({ message: "Task Created Successfully" });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// for getting a single task
router.get("/:id", authMiddleWare, async (req, res) => {
  try {
    const taskId = req.params.id;
    const task = await Task.findById(taskId);
    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    } else {
      if (task.userId.toString() !== req.user.id) {
        return res.status(403).json({ message: "user Not authorized" });
      }
      res.json({ data: task });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// for editing the task
router.put("/:id", authMiddleWare, async (req, res) => {
  try {
    const taskId = req.params.id;
    const { title, description, status, priority } = req.body;
    const task = await Task.findById(taskId);
    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }
    if (task.userId.toString() !== req.user.id) {
      return res.status(403).json({ message: "user Not authorized" });
    } else {
      await Task.findByIdAndUpdate(
        taskId,
        {
          title,
          description,
          status,
          priority,
        },
        {
          new: true,
        },
      );
      res.status(200).json({ message: "Task updated Successfully" });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// for deleting the task
router.delete("/:id", authMiddleWare, async (req, res) => {
  try {
    const taskId = req.params.id;
    const task = await Task.findById(taskId);
    if (!task) {
      return res.status(404).json({ message: "Task not Found" });
    }
    if (task.userId.toString() !== req.user.id) {
      return res.status(403).json({ message: "user Not authorized" });
    } else {
      await Task.findByIdAndDelete(taskId);
      res.status(200).json({ message: "Task Deleted Successfully" });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
