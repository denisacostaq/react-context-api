import React from "react";
import Comment from "./comment.js";

export default function Post({username, isAdmin}) {
    return (
        <div>
            {isAdmin && <button>Delete</button>}
            <h2>Example Post Title</h2>
            <p>This is an example post comment.</p>
            <Comment username={username} isAdmin={isAdmin}></Comment>
        </div>
    )
}