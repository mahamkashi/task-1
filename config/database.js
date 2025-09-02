import mongoose from "mongoose";

export default async function dbConnect(){
  try {
    await mongoose.connect("mongodb+srv://root:root@cluster0.wj3an2d.mongodb.net/practice");
    console.log('Database connected successfully');
  } catch (error) {
    console.log('Error connecting to database');
    console.log(error);
  }
}