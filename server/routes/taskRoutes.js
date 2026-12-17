
const express = require("express");
const mongoose = require("mongoose");
const router = express.Router();
const Task = require("../models/Task");

const ALLOWED_UPDATE_FIELDS = [
  "title",
  "description",
  "priority",
  "dueDate",
  "completed"
];

const VALID_PRIORITIES = ["Low", "Medium", "High"];

function isValidTaskId(id) {
  return mongoose.Types.ObjectId.isValid(id);
}

function validateTaskFields(body, requireTitle = false) {
  if (requireTitle && (typeof body.title !== "string" || body.title.trim() === "")) {
    return "Task title must be a string and cannot be empty";
  }

  if (Object.prototype.hasOwnProperty.call(body, "title")) {
    if (typeof body.title !== "string" || body.title.trim() === "") {
      return "Task title must be a string and cannot be empty";
    }
  }

  if (
    Object.prototype.hasOwnProperty.call(body, "description") &&
    typeof body.description !== "string"
  ) {
    return "Task description must be a string";
  }

  if (
    Object.prototype.hasOwnProperty.call(body, "priority") &&
    !VALID_PRIORITIES.includes(body.priority)
  ) {
    return "Priority must be Low, Medium, or High";
  }

  if (
    Object.prototype.hasOwnProperty.call(body, "completed") &&
    typeof body.completed !== "boolean"
  ) {
    return "Completed must be a boolean";
  }

  if (Object.prototype.hasOwnProperty.call(body, "dueDate")) {
    if (
      body.dueDate !== null &&
      body.dueDate !== "" &&
      (typeof body.dueDate !== "string" ||
        Number.isNaN(Date.parse(body.dueDate)))
    ) {
      return "Due date must be a valid date";
    }
  }

  return null;
}

// GET all tasks
router.get("/", async (req, res) => {
  try {
    const tasks = await Task.find().sort({ createdAt: -1 });
    return res.status(200).json(tasks);
  } catch (error) {
    console.error("Unable to fetch tasks:", error);
    return res.status(500).json({ message: "Unable to fetch tasks" });
  }
});

// POST a new task
router.post("/", async (req, res) => {
  try {
    if (!req.body || typeof req.body !== "object") {
      return res.status(400).json({ message: "Invalid request body" });
    }

    const validationError = validateTaskFields(req.body, true);

    if (validationError) {
      return res.status(400).json({ message: validationError });
    }

    const newTask = new Task({
      title: req.body.title.trim(),
      description: req.body.description ?? "",
      priority: req.body.priority ?? "Medium",
      dueDate: req.body.dueDate ? new Date(req.body.dueDate) : null
    });

    const savedTask = await newTask.save();
    return res.status(201).json(savedTask);
  } catch (error) {
    if (error.name === "ValidationError") {
      return res.status(400).json({ message: "Invalid task data" });
    }

    console.error("Unable to create task:", error);
    return res.status(500).json({ message: "Unable to create task" });
  }
});

// UPDATE a task
router.put("/:id", async (req, res) => {
  try {
    if (!isValidTaskId(req.params.id)) {
      return res.status(400).json({ message: "Invalid task ID" });
    }

    if (!req.body || typeof req.body !== "object" || Array.isArray(req.body)) {
      return res.status(400).json({ message: "Invalid request body" });
    }

    if (Object.keys(req.body).length === 0) {
      return res.status(400).json({
        message: "Update request must contain at least one field"
      });
    }

    const unknownFields = Object.keys(req.body).filter(
      field => !ALLOWED_UPDATE_FIELDS.includes(field)
    );

    if (unknownFields.length > 0) {
      return res.status(400).json({
        message: "Update request contains unsupported fields"
      });
    }

    const validationError = validateTaskFields(req.body);

    if (validationError) {
      return res.status(400).json({ message: validationError });
    }

    const updates = {};

    ALLOWED_UPDATE_FIELDS.forEach(field => {
      if (Object.prototype.hasOwnProperty.call(req.body, field)) {
        updates[field] =
          field === "dueDate"
            ? (req.body.dueDate ? new Date(req.body.dueDate) : null)
            : req.body[field];
      }
    });

    const updatedTask = await Task.findByIdAndUpdate(
      req.params.id,
      updates,
      { new: true, runValidators: true }
    );

    if (!updatedTask) {
      return res.status(404).json({ message: "Task not found" });
    }

    return res.status(200).json(updatedTask);
  } catch (error) {
    if (error.name === "ValidationError" || error.name === "CastError") {
      return res.status(400).json({ message: "Invalid task data" });
    }

    console.error("Unable to update task:", error);
    return res.status(500).json({ message: "Unable to update task" });
  }
});

// DELETE a task
router.delete("/:id", async (req, res) => {
  try {
    if (!isValidTaskId(req.params.id)) {
      return res.status(400).json({ message: "Invalid task ID" });
    }

    const deletedTask = await Task.findByIdAndDelete(req.params.id);

    if (!deletedTask) {
      return res.status(404).json({ message: "Task not found" });
    }

    return res.status(200).json({
      message: "Task deleted successfully"
    });
  } catch (error) {
    console.error("Unable to delete task:", error);
    return res.status(500).json({ message: "Unable to delete task" });
  }
});

module.exports = router;
