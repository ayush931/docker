import express from "express";
import mongoose from "mongoose";

const app = express();

async function connectToDB() {
  const { connection } = await mongoose.connect(
    "mongodb://mongodbcontainer:27017",
  );

  if (connection) {
    console.log(`Connected to DB: ${connection.host}`);
  } else {
    console.log("Failed to connect DB");
  }
}

app.get("/", (req, res) => {
  res.send("Hello world");
});

app.listen(3000, async () => {
  await connectToDB();
  console.log("App is running");
});

