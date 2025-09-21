import React, { useState } from "react";
import "./Card.css";

function Card({ title, image }) {
  const [liked, setLiked] = useState(false);

  const handleLike = () => {
    setLiked(!liked);
  };

  return (
    <div className="card">
      <img src={image} alt={title} className="card-image" />
      <h3 className="card-title">{title}</h3>
      <p className="card-status">{liked ? "Liked ❤️" : "Not Liked ❌"}</p>
      <button onClick={handleLike} className="card-button">
        {liked ? "Unlike" : "Like"}
      </button>
    </div>
  );
}

export default Card;
