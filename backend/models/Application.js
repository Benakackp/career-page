import mongoose from "mongoose";
const applicationSchema = new mongoose.Schema({
  jobId: String,
  name: String,
  email: String,
  phone: String,
  skills: String,
  experience: String,
  resumeUrl: String,
  appliedAt: { type: Date, default: Date.now }
});
export default mongoose.model("Application", applicationSchema);
