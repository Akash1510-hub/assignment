import mongoose from "mongoose";

export async function connectToDatabase(uri) {
  if (!uri) {
    throw new Error("MONGO_URI is not set. Check your .env file.");
  }


  try {
    await mongoose.connect(uri);
    console.log("Connected to MongoDB");

    mongoose.connection.on("connected", () => {
      if (process.env.NODE_ENV !== "test") {
        console.log("Mongoose connection is open");
      }
    });

    mongoose.connection.on("error", (err) => {
      console.error("MongoDB connection error:", err?.message || err);
    });


    process.on("SIGINT", async () => {
      await mongoose.connection.close();
      console.log("MongoDB connection closed on app termination");
      process.exit(0);
    });
  } catch (err) {
    console.error("Error connecting to MongoDB:", err?.message || err);
    throw err; 
  }
}
