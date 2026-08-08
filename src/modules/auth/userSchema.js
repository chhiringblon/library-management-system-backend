import { model, Schema } from "mongoose";

let userSchema = Schema({
  name: { type: String, minLength: 3, required: [true, "Name is required"] },
  email: {
    type: String,
    lowercase: true,
    unique: true,
    required: [true, "Email is required"],
  },
  phone: { type: String, required: [true, "Phone number is required"] },
  password: { type: String, required: [true, "Password is required"] },
  role: {
    type: String,
    enum: ["customer", "admin"],
    default: "admin",
  },
  createdAt: { type: Date, default: Date.now },
});

let User = model("User", userSchema);

export default User;
