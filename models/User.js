import mongoose from "mongoose";
const userSchema = new mongoose.Schema({
  name: String,
  email: { type: String, required: true, unique: true },
  password: String,
  resetToken: String,
  resetTokenExpire: Date
}, { timestamps: true });

const User = mongoose.model('User', userSchema);

export default User;
