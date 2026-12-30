import React, { useState, useEffect } from "react";

import PostList from "./components/PostList";
import NewPostForm from "./components/NewPostForm";
import SinglePostView from "./components/SinglePostView";
import NewCommentForm from "./components/NewCommentForm";

import {
    getAllPosts,
    getPostDetails,
    createNewPost,
    createNewComment,
    updatePost,
    deletePost
} from "./api/api";


const App = () => {

    const [view, setView] = useState("LIST_VIEW");

    const [posts, setPosts] = useState([]);

    const [selectedPostId, setSelectedPostId] = useState(null);

    const [selectedPost, setSelectedPost] = useState(null);

    const [comments, setComments] = useState([]);


    // ==================================================
    // LOAD ALL POSTS
    // ==================================================

    const loadPosts = async () => {

        try {

            const data = await getAllPosts();

            setPosts(data);

        } catch (err) {

            console.error("Failed to load posts", err);

        }

    };


    useEffect(() => {

        loadPosts();

    }, []);


    // ==================================================
    // SELECT A POST
    // ==================================================

    const handleSelectPost = async (postId) => {

        try {

            const { post, comments } = await getPostDetails(postId);

            setSelectedPostId(postId);

            setSelectedPost(post);

            setComments(comments);

            setView("DETAIL_VIEW");

        } catch (err) {

            console.error("Failed to load post details", err);

        }

    };


    // ==================================================
    // BACK TO LIST
    // ==================================================

    const handleBackToList = () => {

        setView("LIST_VIEW");

        setSelectedPostId(null);

        setSelectedPost(null);

        setComments([]);

    };


    // ==================================================
    // CREATE POST
    // ==================================================

    const handleCreatePost = async (newPostData) => {

        try {

            await createNewPost(newPostData);

            await loadPosts();

        } catch (err) {

            console.error("Failed to create post", err);

        }

    };


    // ==================================================
    // UPDATE POST
    // ==================================================

    const handleUpdatePost = async (postId, updatedData) => {

        try {

            const updatedPost = await updatePost(postId, updatedData);

            setSelectedPost(updatedPost);

            await loadPosts();

        } catch (err) {

            console.error("Failed to update post", err);

        }

    };


    // ==================================================
    // DELETE POST
    // ==================================================

    const handleDeletePost = async (postId) => {

        const confirmed = window.confirm(
            "Are you sure you want to delete this post?"
        );

        if (!confirmed) return;

        try {

            await deletePost(postId);

            await loadPosts();

        } catch (err) {

            console.error("Failed to delete post", err);

        }

    };


    // ==================================================
    // CREATE COMMENT
    // ==================================================

    const handleCreateComment = async (newCommentData) => {

        if (!selectedPostId) return;

        try {

            await createNewComment(selectedPostId, newCommentData);

            const { comments } = await getPostDetails(selectedPostId);

            setComments(comments);

        } catch (err) {

            console.error("Failed to create comment", err);

        }

    };


    // ==================================================
    // UI
    // ==================================================

    return (

        <div style={{
            maxWidth: "800px",
            margin: "0 auto",
            padding: "20px"
        }}>

            <h1>Mini-Twitter</h1>

            {view === "LIST_VIEW" ? (

                <>

                    <NewPostForm
                        onCreatePost={handleCreatePost}
                    />

                    <PostList
                        posts={posts}
                        onSelectPost={handleSelectPost}
                        onDeletePost={handleDeletePost}
                    />

                </>

            ) : (

                <>

                    <button
                        onClick={handleBackToList}
                        style={{ marginBottom: "20px" }}
                    >
                        &larr; Back to Posts
                    </button>

                    <SinglePostView
                        post={selectedPost}
                        comments={comments}
                        onUpdatePost={handleUpdatePost}
                    />

                    <NewCommentForm
                        onCreateComment={handleCreateComment}
                    />

                </>

            )}

        </div>

    );

};

export default App;