import mongoose from "mongoose";

const OptionSchema = new mongoose.Schema({
  text: { type: String },
});

const QuestionSchema = new mongoose.Schema({
  clientId: { type: String },
  type: { type: String, enum: ["categorize", "cloze", "comprehension"], required: true },
  title: { type: String, required: true },
  image: { type: String },
  options: [OptionSchema],
  correctCategories: [{ type: String }],
  clozeText: { type: String },
  comprehensionPassage: { type: String },
}, { timestamps: true });

const FormSchema = new mongoose.Schema({
  title: { type: String, required: true },
  headerImage: { type: String },
  questions: [QuestionSchema],
  meta: { type: Object }
}, { timestamps: true });

export default mongoose.models.Form || mongoose.model("Form", FormSchema);
