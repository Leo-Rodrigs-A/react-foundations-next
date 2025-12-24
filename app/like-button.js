'use client';

import { useState } from "react";

export default function LikeButton() {
    const [likes, setLikes] = useState(0);
    function handleClick(){
        setLikes(likes + 1);
        console.log("contagem de cliques aumentada");
    };
    return<button onClick={handleClick}>Like({likes})</button>
};