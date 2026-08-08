import { model, Schema } from "mongoose";

let borrowSchema = Schema(
  {
    bookId: { type: String, required: true },
    bookTitle: { type: String, required: true },
    borrowerName: { type: String, required: [true, "Borrower name is required"] },
    borrowerPhone: { type: String, required: [true, "Borrower phone is required"] },
    borrowedDate: { type: Date, default: Date.now },
    dueDate: { type: Date, required: true },
    returnedDate: { type: Date, default: null },
    status: {
      type: String,
      enum: ["borrowed", "returned"],
      default: "borrowed",
    },
  },
  { timestamps: true },
);

const Borrow = model("Borrow", borrowSchema);

export default Borrow;