import React, { use } from "react";
import "./Counter.css";
import { useState } from "react";

function LikeButton() {
  const [isLiked, setIsLiked] = useState(false);

  return (
    <div>
      <button onClick={() => setIsLiked(!isLiked)}>
        {isLiked ? "❤️" : "🤍"} {isLiked ? 1 : 0}
      </button>
    </div>
  );
}

export default LikeButton;
