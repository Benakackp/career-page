import mongoose from "mongoose";
const adminSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true } // plain text for demo; hash in production
});
export default mongoose.model("Admin", adminSchema);
