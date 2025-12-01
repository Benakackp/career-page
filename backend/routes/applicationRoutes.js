import express from "express";
import multer from "multer";
import path from "path";
import Application from "../models/Application.js";

const router = express.Router();
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads/");
  },
  filename: function (req, file, cb) {
    const ext = path.extname(file.originalname);
    cb(null, Date.now() + ext);
  }
});
const upload = multer({ storage });

// Apply (with optional resume upload)
router.post("/apply", upload.single("resume"), async (req, res) => {
  const body = req.body;
  if (req.file) body.resumeUrl = "/uploads/" + req.file.filename;
  const app = await Application.create(body);
  res.json({ message: "Application submitted", application: app });
});

// Get applicants for a job (public)
router.get("/:jobId", async (req, res) => {
  const applicants = await Application.find({ jobId: req.params.jobId });
  res.json(applicants);
});

export default router;
