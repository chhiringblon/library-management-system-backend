import { model, Schema } from "mongoose";

let bookSchema = Schema(
  {
    title: { type: String, required: [true, "Book title is required"] },
    author: { type: String, required: [true, "Author name is required"] },
    shortCode: {
      type: String,
      minLength: 3,
      maxLength: 3,
      required: [true, "Book short code is required"],
    },
    category: {
      type: String,
      enum: [
        "fiction",
        "non-fiction",
        "science",
        "history",
        "biography",
        "fantasy",
        "technology",
      ],
      required: true,
    },
    status: {
      type: String,
      enum: ["available", "borrowed"],
      default: "available",
    },
  },
  { timestamps: true },
);

const Book = model("Book", bookSchema);

export default Book;
