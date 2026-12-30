import React from "react";

const PostList = ({
    posts,
    onSelectPost,
    onDeletePost
}) => {

    return (
        <div>

            <h2>Posts</h2>

            {posts.length === 0 && (
                <p>No posts yet.</p>
            )}

            {posts.map(post => (

                <div
                    key={post._id}
                    style={{
                        border: "1px solid #ccc",
                        padding: "10px",
                        margin: "10px 0"
                    }}
                >

                    <div
                        onClick={() => onSelectPost(post._id)}
                        style={{ cursor: "pointer" }}
                    >

                        <h3>{post.name}</h3>

                        <p>{post.content}</p>

                    </div>

                    <button
                        onClick={() => onDeletePost(post._id)}
                    >
                        Delete
                    </button>

                </div>

            ))}

        </div>
    );
};

export default PostList;