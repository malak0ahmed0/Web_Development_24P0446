import express from "express";
import cors from "cors";

import mongoose from "mongoose";

import Post from "./models/post.js";

const app = express();

app.use(cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173"
}));

app.use(express.json());


// Check whether an ID is a valid MongoDB ObjectId
const isValidId = (id) => mongoose.isValidObjectId(id);


// HEALTH CHECK
app.get("/api/health", (req, res) => res.json({ status: "ok" }));


// GET ALL POSTS
app.get("/posts", async (req, res) => {

    try {

        const posts = await Post.find();

        res.json(posts);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

});


// GET ONE POST
app.get("/posts/:id", async (req, res) => {

    try {

        const postId = req.params.id;

        if (!isValidId(postId)) {
            return res.status(400).json({
                message: "Invalid post ID"
            });
        }

        const post = await Post.findById(postId);

        if (!post) {
            return res.status(404).json({
                message: "Post not found"
            });
        }

        res.json(post);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

});


// CREATE POST
app.post("/posts", async (req, res) => {

    try {

        const { name, content } = req.body;

        if (
            typeof name !== "string" ||
            !name.trim() ||
            typeof content !== "string" ||
            !content.trim()
        ) {
            return res.status(400).json({
                message: "Name and content are required"
            });
        }

        const newPost = await Post.create({
            name: name.trim(),
            content: content.trim(),
            comments: []
        });

        res.status(201).json(newPost);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

});


// UPDATE POST
app.put("/posts/:id", async (req, res) => {

    try {
        const postId = req.params.id;

        if (!isValidId(postId)) {
            return res.status(400).json({
                message: "Invalid post ID"
            });
        }

        const post = await Post.findById(postId);

        if (!post) {
            return res.status(404).json({
                message: "Post not found"
            });
        }

        const { name, content } = req.body;

        if (
            name !== undefined &&
            (typeof name !== "string" || !name.trim())
        ) {
            return res.status(400).json({
                message: "Name must be a non-empty string"
            });
        }

        if (
            content !== undefined &&
            (typeof content !== "string" || !content.trim())
        ) {
            return res.status(400).json({
                message: "Content must be a non-empty string"
            });
        }

        if (name !== undefined) {
            post.name = name.trim();
        }

        if (content !== undefined) {
            post.content = content.trim();
        }

        await post.save();

        res.json(post);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

});


// DELETE POST
app.delete("/posts/:id", async (req, res) => {

    try {

        const postId = req.params.id;

        if (!isValidId(postId)) {
            return res.status(400).json({
                message: "Invalid post ID"
            });
        }

        const post = await Post.findByIdAndDelete(postId);

        if (!post) {
            return res.status(404).json({
                message: "Post not found"
            });
        }

        res.status(204).end();

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

});


// GET COMMENTS OF A POST
app.get("/posts/:id/comments", async (req, res) => {

    try {

        const postId = req.params.id;

        if (!isValidId(postId)) {
            return res.status(400).json({
                message: "Invalid post ID"
            });
        }

        const post = await Post.findById(postId);

        if (!post) {
            return res.status(404).json({
                message: "Post not found"
            });
        }

        res.json(post.comments);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

});


// ADD COMMENT TO A POST
app.post("/posts/:id/comments", async (req, res) => {

    try {

        const postId = req.params.id;

        if (!isValidId(postId)) {
            return res.status(400).json({
                message: "Invalid post ID"
            });
        }

        const post = await Post.findById(postId);

        if (!post) {
            return res.status(404).json({
                message: "Post not found"
            });
        }

        const { comment } = req.body;

        if (
            typeof comment !== "string" ||
            !comment.trim()
        ) {
            return res.status(400).json({
                message: "Comment is required"
            });
        }

        // Add comment to the comments array
        post.comments.push({
            comment: comment.trim()
        });

        // Save updated post
        await post.save();

        // Return the newly created comment
        const newComment = post.comments[post.comments.length - 1];

        res.status(201).json(newComment);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

});

export default app;
