import express from "express";
import Job from "../models/Job.js";
import auth from "../middleware/auth.js";
const router = express.Router();

// Add job (admin)
router.post("/add", auth, async (req, res) => {
  const job = await Job.create(req.body);
  res.json(job);
});

// List jobs (public)
router.get("/", async (req, res) => {
  const jobs = await Job.find().sort({ createdAt: -1 });
  res.json(jobs);
});

// Delete job (admin)
router.delete("/:id", auth, async (req, res) => {
  await Job.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
});

export default router;
