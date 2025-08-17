import mongoose from "mongoose";

const resourceSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: String,
  type: { type: String, enum: ["youtube", "pdf", "link", "gpt"], required: true },
  url: { type: String, required: true },
  contributor: String,
  conceptId: { type: mongoose.Schema.Types.ObjectId, ref: "Concept" }
}, { timestamps: true });

export default mongoose.model("Resource", resourceSchema);
