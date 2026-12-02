import React from "react";
import FriendItem from "./FriendItem";

function FriendList({ friends, onToggleFollow }) {
  return (
    <div>
      <h3>My Friends</h3>
      <p>Total friends: {friends.length}</p>
      <ul>
        {friends.map((friend) => (
          <FriendItem
            key={friend.id}
            friend={friend}
            onToggleFollow={onToggleFollow}
          />
        ))}
      </ul>
    </div>
  );
}

export default FriendList;
