import mongoose from "mongoose";

const AnswerSchema = new mongoose.Schema({
  questionClientId: String,
  questionId: mongoose.Schema.Types.ObjectId,
  answer: mongoose.Schema.Types.Mixed
});

const ResponseSchema = new mongoose.Schema({
  formId: { type: mongoose.Schema.Types.ObjectId, ref: "Form", required: true },
  answers: [AnswerSchema],
  meta: { ip: String, userAgent: String }
}, { timestamps: true });

export default mongoose.models.Response || mongoose.model("Response", ResponseSchema);
