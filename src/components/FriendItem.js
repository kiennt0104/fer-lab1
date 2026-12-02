import React from "react";

function FriendItem({ friend, onToggleFollow }) {
  const { id, name, age, address, isFollowing } = friend;

  return (
    <li className="friend-item">
      <span>
        {name} - Age: {age} - Address: {address}{" "}
      </span>
      <button
        type="button"
        onClick={() => onToggleFollow(id)}
      >
        {isFollowing ? "Following" : "Follow"}
      </button>
    </li>
  );
}

export default FriendItem;