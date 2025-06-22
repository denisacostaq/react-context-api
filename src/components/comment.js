import React, { useContext } from "react";
import UserInfoContext from "../context/user-info-context.js";

export default function Comment() {
    const {username, isAdmin} = useContext(UserInfoContext);
    return (
        <div>
            <h3>Comments</h3>
            <p>Logged in as {username}</p>
            {isAdmin && <button>Edit comment</button>}
        </div>
    )
}