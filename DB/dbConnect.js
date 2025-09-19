import mongoose from "mongoose";

// if (!process.env.MONGO_URI) {
//   console.log("provide Database URI ");
//   process.exit(1);
// }

const dbConnect = async () => {
  try {
    const connection = await mongoose.connect(process.env.MONGO_URI);
    if (connection) {
      console.log("success");
    }
  } catch (error) {
    console.log("Error connecting Db", error.message);
    process.exit(1);
  }
};
export { dbConnect };
