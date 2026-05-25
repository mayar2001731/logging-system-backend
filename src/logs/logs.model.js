import mongoose from "mongoose";

const logSchema = new mongoose.Schema({
  message: {
    type: String,
    required: true
  },
  level: {
    type: String,
    enum: ["INFO", "WARN", "ERROR"],
    required: true
  },
  count: {
    type: Number,
    default: 1
  },
  application: {
    type: mongoose.Schema.ObjectId,
    ref: "Application",
    required: true
  }
}, { timestamps: true });

const Log = mongoose.model("Log", logSchema);

export default Log;