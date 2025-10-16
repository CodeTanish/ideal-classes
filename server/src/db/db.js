import mongoose from "mongoose";

export async function connectToDb() {
  try {
    await mongoose.connect(process.env.MONGODB_URL).then(() => {
      console.log("connect sucessfully to database");
    });
  } catch (err) {
    console.log('error from database: ',err);
    throw new Error('problem is in the database')
    process.exit(1);
  }
}
