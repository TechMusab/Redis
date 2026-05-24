import express from "express";
import mongoose from "mongoose";
import redis from "ioredis";
const app = express();

const Redis = new redis(process.env.REDIS_URL || "redis://localhost:6379");

app.get("/redis", async (req, res) => {
  const reply = await Redis.ping();
  res.json({
    message: reply,
  });
});
app.get("/mongo", async (req, res) => {
  try {
    await mongoose.connect(
      process.env.MONGO_URL || "mongodb://localhost:27017/db_redis"
    );
    res.json({
      message: "MongoDB connected",
    });
  } catch (error) {
    res.status(500).json({
      message: "MongoDB connection failed",
      error: error.message,
    });
  }
});
app.listen(3000, () => {
    console.log("Server is running on port 3000");
})

