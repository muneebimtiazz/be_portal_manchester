import { Company } from "../models/company.model.js";
import { User } from "../models/user.model.js";

export const createCompany = async (req, res) => {
  try {
    const { name, description } = req.body;

    const company = await Company.create({
      name,
      description,
      createdBy: req.user.id,
    });

    res.status(201).json(company);
  } catch {
    res.status(500).json({ message: "Create company failed" });
  }
};

export const getCompanies = async (req, res) => {
  try {
    const companies = await Company.find()
      .populate("employees", "fname email role")
      .populate("createdBy", "fname email");

    res.json(companies);
  } catch {
    res.status(500).json({ message: "Fetch companies failed" });
  }
};

export const addEmployee = async (req, res) => {
  try {
    const { userId } = req.body;

    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const company = await Company.findByIdAndUpdate(
      req.params.id,
      { $addToSet: { employees: userId } },
      { new: true }
    ).populate("employees", "fname email role");

    if (!company) {
      return res.status(404).json({ message: "Company not found" });
    }

    res.json(company);
  } catch {
    res.status(500).json({ message: "Add employee failed" });
  }
};