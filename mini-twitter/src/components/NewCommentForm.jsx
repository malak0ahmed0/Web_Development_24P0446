import React, { useState } from "react";

const NewCommentForm = ({ onCreateComment }) => {

    const [comment, setComment] = useState("");

    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {

        e.preventDefault();

        const trimmedComment = comment.trim();

        if (!trimmedComment) return;

        try {

            setLoading(true);

            await onCreateComment({
                comment: trimmedComment
            });

            setComment("");

        } catch (error) {

            console.error("Failed to add comment:", error);

        } finally {

            setLoading(false);

        }

    };

    return (

        <form
            onSubmit={handleSubmit}
            style={{ marginTop: "20px" }}
        >

            <h4>Add a Comment</h4>

            <div style={{ marginBottom: "10px" }}>

                <textarea
                    placeholder="Your comment"
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    required
                    style={{
                        width: "100%",
                        padding: "8px",
                        minHeight: "60px"
                    }}
                />

            </div>

            <button type="submit" disabled={loading}>

                {loading ? "Adding..." : "Add Comment"}

            </button>

        </form>

    );
};

export default NewCommentForm;