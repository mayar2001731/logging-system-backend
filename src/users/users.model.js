import mongoose from "mongoose";
import bcrypt from "bcrypt";
import crypto from "crypto";

const usersSchema = new mongoose.Schema({
  username: {
    type: String,
    required: true,
    minLength: 3
  },
  email: {
    type: String,
    required: true,
    unique: true
  },
  password: {
    type: String,
    required: true,
    minLength: 8
  },
  apiKey: {
    type: String,
    unique: true
  }
});

usersSchema.pre("save", async function () {
  if (!this.apiKey) {
    this.apiKey = crypto.randomBytes(24).toString("hex");
  }

  if (!this.isModified("password")) return;

  this.password = await bcrypt.hash(this.password, 10);
});

const User = mongoose.model("User", usersSchema);

export default User;