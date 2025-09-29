const express =  require("express");
const Blog = require("../models/Blog");
const auth = require("../middleware/authMiddleware");
const mongoose = require('mongoose');

const router = express.Router();

// Create Blog

router.post("/",auth,async(req,res)=>{
    const blog = new Blog ({...req.body, author:req.user});
    await blog.save();
    res.json(blog);
});

// Get all blogs

router.get("/",async (req,res)=>{
    const blogs = await Blog.find().populate("author", "username");
    res.json(blogs);
});

// Edit Blog

// Edit Blog
router.put("/:id", auth, async (req, res) => {
  try {
    console.log("Update request:", req.params.id, req.body);

    const blog = await Blog.findByIdAndUpdate(
      req.params.id,
      { title: req.body.title, content: req.body.content }, // only allow safe fields
      { new: true, runValidators: true }
    );

    if (!blog) {
      return res.status(404).json({ msg: "Blog not found" });
    }

    res.json(blog);
  } catch (err) {
    console.error("Update error:", err.message);
    res.status(500).json({ msg: "Server error while updating blog" });
  }
});


// Delete blog

router.delete("/:id", auth, async (req, res) => {
  try {
    // 1️⃣ Validate blog ID
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ msg: "Invalid blog ID" });
    }

    // 2️⃣ Find the blog
    const blog = await Blog.findById(req.params.id);
    console.log(blog, req.params)
    if (!blog) return res.status(404).json({ msg: "Blog not found" });

    // 3️⃣ Check if the logged-in user is the author
    // Assuming authMiddleware sets req.user = user ID string
    if (!blog.author || blog.author.toString() !== req.user) {
      return res.status(403).json({ msg: "You are not authorized to delete this blog" });
    }

    // 4️⃣ Delete the blog
    await Blog.findByIdAndDelete(req.params.id);
    res.json({ msg: "Blog deleted successfully" });
    
  } catch (err) {
    console.error("Error deleting blog:", err);
    res.status(500).json({ msg: "Server error" });
  }
});


module.exports = router;
