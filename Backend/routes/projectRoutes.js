import express from "express";
import Project from "../models/Project.js";

const router = express.Router();

// Create Job (Client)
router.post("/", async (req, res) => {
  try {
    const project = new Project(req.body);
    await project.save();
    res.json(project);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Get all jobs
router.get("/", async (req, res) => {
  const projects = await Project.find().populate("postedBy", "email role");
  res.json(projects);
});

// Apply to job
router.post("/:id/apply", async (req, res) => {
  const { userId } = req.body;

  const project = await Project.findById(req.params.id);

  project.applications.push({ user: userId });

  await project.save();

  res.json({ message: "Applied successfully" });
});

export default router;