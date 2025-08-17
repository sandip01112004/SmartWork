import mongoose from "mongoose";

const conceptSchema = new mongoose.Schema({
  name: String,
  resources: [{ type: mongoose.Schema.Types.ObjectId, ref: "Resource" }]
});

const chapterSchema = new mongoose.Schema({
  name: String,
  concepts: [conceptSchema]
});

const subjectSchema = new mongoose.Schema({
  name: String,
  chapters: [chapterSchema]
});

const classSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: String,
  subjects: [subjectSchema]
}, { timestamps: true });

export default mongoose.model("Class", classSchema);
