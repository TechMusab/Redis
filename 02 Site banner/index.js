import express from "express";
import mongoose from "mongoose";
import Redis from "ioredis";
const app = express();
app.use(express.json());

const redis = new Redis(process.env.REDIS_URL || "redis://localhost:6379");

const BANNER_KEY = "app:banner";

app.post("/banner", async (req, res) => {
  const { banner } = req.body;
  if (!banner) {
    return res.status(400).json({
      message: "Banner content is required",
    });
  }
  await redis.set(BANNER_KEY, banner);
  res.json({
    message: "Banner updated",
  });
})
app.get("/banner", async (req, res) => {
  const banner = await redis.get(BANNER_KEY);
  res.json({
    banner: banner || "No banner set",
  });
});
app.delete("/banner", async (req, res) => {
  await redis.del(BANNER_KEY);
  res.json({
    message: "Banner deleted",
  });
});
app.get("/banner/exists", async (req, res) => {
  const exists = await redis.exists(BANNER_KEY);
  res.json({
    exists: exists
  });
});


app.listen(3000, () => {
    console.log("Server is running on port 3000");
})

