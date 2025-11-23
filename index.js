const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const Post = require("./model/postModel");

dotenv.config();

const app = express();
app.use(express.json());

mongoose
  .connect(process.env.MONGO_URL)
  .then(() => console.log("✅ Connected to MongoDB"))
  .catch((err) => console.log("❌ MongoDB Connection Error:", err));


app.get("/getPosts", async (req, res) => {
  const posts = await Post.find();
  res.json(posts);
});

app.post("/addPosts", async (req, res) => {
  const { title, content } = req.body;

  const newPost = new Post({ title, content });
  await newPost.save();

  res.json({ message: "Post added successfully!", post: newPost });
});

app.delete("/delPosts/:id", async (req, res) => {
  await Post.findByIdAndDelete(req.params.id);
  res.json({ message: "Post deleted successfully!" });
});

app.patch("/post/:id", async (req, res) => {
  const updatedPost = await Post.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
  });

  res.json({ message: "Post updated successfully!", updatedPost });
});

app.listen(process.env.PORT, () => {
  console.log(`🚀 Server running at http://localhost:${process.env.PORT}`);
});
