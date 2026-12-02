import React, { useState } from "react";
import studentProfile from "./data/student";
import initialFriends from "./data/friends";
import StudentProfile from "./components/StudentProfile";
import FriendList from "./components/FriendList";
import "./App.css";

function App() {
  const [isOnline, setIsOnline] = useState(studentProfile.isOnline);
  const [friends, setFriends] = useState(initialFriends);

  const handleToggleStatus = () => {
    setIsOnline((prev) => !prev);
  };

  const handleToggleFollow = (friendId) => {
    setFriends((prevFriends) =>
      prevFriends.map((friend) =>
        friend.id === friendId
          ? { ...friend, isFollowing: !friend.isFollowing }
          : friend
      )
    );
  };

  return (
    <div className="profile-card">
      <StudentProfile
        student={studentProfile}
        isOnline={isOnline}
        onToggleStatus={handleToggleStatus}
      />
      <FriendList friends={friends} onToggleFollow={handleToggleFollow} />
    </div>
  );
}

export default App;
