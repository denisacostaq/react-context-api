import React, { useContext } from "react";
import UserInfoContext from "../context/user-info-context.js";
import Post from "./post.js";

export default function BlogPage() {
    const userInfo = useContext(UserInfoContext);
    return (
        <div>
            <h1>Blog</h1>
            <Post username={userInfo.username} isAdmin={userInfo.isAdmin}/>
        </div>
    )
}