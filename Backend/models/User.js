import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  password: String,
  role: {
    type: String,
    enum: ["client", "freelancer"],
    default: "freelancer",
  },
});

export default mongoose.model("User", userSchema);