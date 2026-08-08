import { Router } from "express";
import Book from "./bookSchema.js";

const bookRoute = Router();

bookRoute
  .route("/")
  .post(async (req, res, next) => {
    try {
      let result = await Book.create(req.body);
      res.status(200).json({
        success: true,
        message: "Book created successfully",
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
      let result = await Book.find();
      res.status(200).json({
        success: true,
        message: "Book read successfully",
        result: result,
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: error.message,
      });
    }
  });

bookRoute
  .route("/:id")
  .get(async (req, res, next) => {
    try {
      let result = await Book.findById(req.params.id);
      res.status(200).json({
        success: true,
        message: "Book id read successfully",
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
      let result = await Book.findByIdAndUpdate(req.params.id, req.body, {
        new: true,
      });
      res.status(200).json({
        success: true,
        message: "Book id updated successfully",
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
      let result = await Book.findByIdAndDelete(req.params.id);
      res.status(200).json({
        success: true,
        message: "Book id deleted successfully",
        result: result,
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: error.message,
      });
    }
  });

export default bookRoute;