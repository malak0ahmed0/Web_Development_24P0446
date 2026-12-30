const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

const request = async (url, options = {}) => {
    const response = await fetch(`${API_URL}${url}`, options);
    if (!response.ok) {
        const error = await response.json().catch(() => ({}));
        throw new Error(
            error.message || `Request failed: ${response.status}`
        );
    }
    if (response.status === 204) {
        return null;
    }
    return response.json();
};

export const getAllPosts = async () => {
    return request("/posts");
};

export const getPostDetails = async (postId) => {
    const [post, comments] = await Promise.all([
        request(`/posts/${postId}`),
        request(`/posts/${postId}/comments`)
    ]);
    return {
        post,
        comments
    };
};

export const createNewPost = async (newPostData) => {
    return request("/posts", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(newPostData)
    });
};

export const updatePost = async (postId, updatedData) => {
    return request(`/posts/${postId}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(updatedData)
    });
};

export const deletePost = async (postId) => {
    return request(`/posts/${postId}`, {
        method: "DELETE"
    });
};

export const createNewComment = async (postId, newCommentData) => {
    return request(`/posts/${postId}/comments`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(newCommentData)
    });
};