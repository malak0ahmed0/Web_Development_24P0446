import express from "express";
import cors from "cors";
const app = express();

app.use(cors({
    origin: "http://localhost:5173"
}));
app.use(express.json());
let posts = [];

let nextPostId = 1;
let nextCommentId = 1;

app.get("/posts", (req, res) => {
    res.json(posts);
});

app.get("/posts/:id", (req, res) => {
    const postId = Number(req.params.id);
    const post = posts.find(post => post.id === postId);
    if (!post) {
        return res.status(404).json({
            message: "Post not found"
        });
    }
    res.json(post);
});

app.post("/posts", (req, res) => {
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
    const newPost = {
        id: nextPostId++,
        name: name.trim(),
        content: content.trim(),
        comments: []
    };
    posts.push(newPost);
    res.status(201).json(newPost);
});

app.put("/posts/:id", (req, res) => {
    const postId = Number(req.params.id);
    const post = posts.find(post => post.id === postId);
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
    res.json(post);
});

app.delete("/posts/:id", (req, res) => {

    const postId = Number(req.params.id);

    const postIndex = posts.findIndex(
        post => post.id === postId
    );

    if (postIndex === -1) {
        return res.status(404).json({
            message: "Post not found"
        });
    }

    posts.splice(postIndex, 1);

    res.status(204).end();
});

app.get("/posts/:id/comments", (req, res) => {

    const postId = Number(req.params.id);

    const post = posts.find(post => post.id === postId);

    if (!post) {
        return res.status(404).json({
            message: "Post not found"
        });
    }

    res.json(post.comments);
});

app.post("/posts/:id/comments", (req, res) => {

    const postId = Number(req.params.id);

    const post = posts.find(post => post.id === postId);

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

    const newComment = {
        id: nextCommentId++,
        comment: comment.trim()
    };

    post.comments.push(newComment);

    res.status(201).json(newComment);
});

app.listen(3000, () => {
    console.log(`Server running on http://localhost:${3000}`);
});