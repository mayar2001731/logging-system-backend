import mongoose from "mongoose";

const applicationSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    unique: true,
    validate: {
      validator: (value) => !/\s/.test(value),
      message: "Application name must not contain spaces."
    }
  },
  developer: {
    type: mongoose.Schema.ObjectId,
    ref: "User",
    required: true
  }
}, { timestamps: true });

const Application = mongoose.model("Application", applicationSchema);

export default Application;