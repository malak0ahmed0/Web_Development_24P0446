import mongoose from "mongoose";
const commentSchema = new mongoose.Schema({
    comment: {
        type: String,
        required: true,
        trim: true
    }
}, {
    timestamps: true
});

const postSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
    content: {
        type: String,
        required: true,
        trim: true
    },
    comments: [commentSchema]
}, {
    timestamps: true
});

const Post = mongoose.model("Post", postSchema);
export default Post;