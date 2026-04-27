import mongoose from "mongoose";

const projectSchema = new mongoose.Schema({
  title: String,
  description: String,
  budget: Number,
  postedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
  },
  applications: [
    {
      user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
      date: { type: Date, default: Date.now },
    },
  ],
});

export default mongoose.model("Project", projectSchema);