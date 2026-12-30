import React, { useState } from "react";
import CommentList from "./CommentList";

const SinglePostView = ({
    post,
    comments,
    onUpdatePost
}) => {

    const [editing, setEditing] = useState(false);

    const [name, setName] = useState("");
    const [content, setContent] = useState("");

    if (!post) {
        return <div>Loading post...</div>;
    }

    const handleEdit = () => {

        setName(post.name);
        setContent(post.content);

        setEditing(true);

    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        await onUpdatePost(post._id, {
            name,
            content
        });

        setEditing(false);

    };

    return (
        <div>

            {editing ? (

                <form onSubmit={handleSubmit}>

                    <h3>Edit Post</h3>

                    <input
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                    />

                    <textarea
                        value={content}
                        onChange={(e) => setContent(e.target.value)}
                        required
                    />

                    <button type="submit">
                        Save Changes
                    </button>

                    <button
                        type="button"
                        onClick={() => setEditing(false)}
                    >
                        Cancel
                    </button>

                </form>

            ) : (

                <>
                    <h2>{post.name}</h2>

                    <p>{post.content}</p>

                    <button onClick={handleEdit}>
                        Edit
                    </button>
                </>

            )}

            <hr />

            <CommentList comments={comments} />

        </div>
    );
};

export default SinglePostView;