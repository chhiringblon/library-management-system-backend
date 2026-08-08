import mongoose from "mongoose";

let connectToMongoDb = () => {
  mongoose.connect("mongodb://localhost:27017/LMS");
  console.log("Application is connected to Database");
};

export default connectToMongoDb;
