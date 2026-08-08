import cors from "cors";
import express, { json } from "express";
import connectToMongoDb from "./src/Database/connectToMongoDb.js";
import authRoute from "./src/modules/auth/authRoute.js";
import userRoute from "./src/modules/auth/userRoute.js";
import bookRoute from "./src/modules/book/bookRoute.js";
import borrowRoute from "./src/modules/borrow-return/borrowRoute.js";
const app = express();

app.listen(8000, () => {
  console.log("Application is listening at port 8000");
  connectToMongoDb();
});

app.use(cors());
app.use(json());

app.use("/user", authRoute);
app.use("/user/profile", userRoute);
app.use("/book", bookRoute);
app.use("/borrow", borrowRoute);
