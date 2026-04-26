import mongoose from "mongoose";
import Resume from "../const.js";

const Data = async () => {
  try {
    const response = await mongoose.connect(`${process.env.MONGODB}/${Resume}`);
    console.log("database connected successfully");
    return response;
  } catch (error) {
    console.log(error);
    process.exit(1);
  }
};

export default Data;
