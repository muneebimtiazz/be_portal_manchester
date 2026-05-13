import { Project } from "../models/project.model.js";
import { User } from "../models/user.model.js";
import mongoose from "mongoose";

export const createProject = async (req, res) => {
  try {
    const { name, description, companyId } = req.body;

    if (!mongoose.Types.ObjectId.isValid(companyId)) {
      return res.status(400).json({ message: "Invalid company id" });
    }

    const project = await Project.create({
      name,
      description,
      companyId,
      createdBy: req.user.id,
    });

    res.status(201).json(project);
  } catch {
    res.status(500).json({ message: "Create project failed" });
  }
};

export const getProjects = async (req, res) => {
  try {
    const projects = await Project.find()
      .populate("members", "fname email role")
      .populate("companyId", "name");

    res.json(projects);
  } catch {
    res.status(500).json({ message: "Fetch projects failed" });
  }
};

export const addMember = async (req, res) => {
  try {
    const { userId } = req.body;

    const project = await Project.findByIdAndUpdate(
      req.params.id,
      { $addToSet: { members: userId } },
      { new: true }
    )
      .populate("members", "fname email role")
      .populate("companyId", "name");

    if (!project) {
      return res.status(404).json({ message: "Project not found" });
    }

    res.json(project);
  } catch {
    res.status(500).json({ message: "Add member failed" });
  }
};