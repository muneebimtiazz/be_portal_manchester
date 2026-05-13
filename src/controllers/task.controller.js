import { Task } from "../models/task.model.js";

/* ================= CREATE TASK ================= */
export const createTask = async (req, res) => {
  try {
    const {
      title,
      description,
      projectId,
      assignedTo,
      dueDate,
    } = req.body;

    if (!title || !projectId || !assignedTo || !dueDate) {
      return res.status(400).json({
        message: "Missing required fields",
      });
    }

    const task = await Task.create({
      title,
      description,
      projectId,
      assignedTo,
      dueDate,
      status: "TODO", // FIXED (matches schema)
      createdBy: req.user.id,
    });

    res.status(201).json(task);
  } catch (err) {
    console.log("CREATE TASK ERROR:", err);

    res.status(400).json({
      message: "Create task failed",
      error: err.message,
    });
  }
};

/* ================= GET TASKS ================= */
export const getTasks = async (req, res) => {
  try {
    const tasks = await Task.find()
      .populate("assignedTo", "fname email role")
      .populate("projectId", "name");

    res.json(tasks);
  } catch (err) {
    res.status(500).json({
      message: "Fetch tasks failed",
      error: err.message,
    });
  }
};

/* ================= UPDATE TASK ================= */
export const updateTask = async (req, res) => {
  try {
    const task = await Task.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json(task);
  } catch (err) {
    res.status(500).json({
      message: "Update task failed",
      error: err.message,
    });
  }
};

/* ================= STATUS UPDATE ================= */
export const updateTaskStatus = async (req, res) => {
  try {
    const task = await Task.findOneAndUpdate(
      {
        _id: req.params.id,
        assignedTo: req.user.id,
      },
      { status: req.body.status },
      { new: true }
    );

    res.json(task);
  } catch (err) {
    res.status(500).json({
      message: "Update status failed",
      error: err.message,
    });
  }
};