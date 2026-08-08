import { Router } from "express";
import Borrow from "./borrowSchema.js";

const borrowRoute = Router();

borrowRoute
  .route("/")
  .post(async (req, res, next) => {
    try {
      let result = await Borrow.create(req.body);
      res.status(200).json({
        success: true,
        message: "Book borrowed successfully",
        data: result,
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: error.message,
      });
    }
  })
  .get(async (req, res, next) => {
    try {
      let result = await Borrow.find();
      res.status(200).json({
        success: true,
        message: "Borrow records read successfully",
        result: result,
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: error.message,
      });
    }
  });

borrowRoute
  .route("/:id")
  .get(async (req, res, next) => {
    try {
      let result = await Borrow.findById(req.params.id);
      res.status(200).json({
        success: true,
        message: "Borrow record read successfully",
        result: result,
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: error.message,
      });
    }
  })
  .patch(async (req, res, next) => {
    try {
      let result = await Borrow.findByIdAndUpdate(req.params.id, req.body, {
        new: true,
      });
      res.status(200).json({
        success: true,
        message: "Borrow record updated successfully",
        result: result,
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: error.message,
      });
    }
  })
  .delete(async (req, res, next) => {
    try {
      let result = await Borrow.findByIdAndDelete(req.params.id);
      res.status(200).json({
        success: true,
        message: "Borrow record deleted successfully",
        result: result,
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: error.message,
      });
    }
  });

export default borrowRoute;