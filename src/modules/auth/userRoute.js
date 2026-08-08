import { Router } from "express";
import User from "./userSchema.js";

let userRoute = Router();

userRoute.route("/:id").get(async (req, res, next) => {
  try {
    let result = await User.findById(req.params.id).select("-password");
    res.status(200).json({
      success: true,
      message: "User read successfully",
      result: result,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
});

userRoute.route("/:id").patch(async (req, res, next) => {
  try {
    let result = await User.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    }).select("-password");
    res.status(200).json({
      success: true,
      message: "User updated successfully",
      result: result,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
});

export default userRoute;