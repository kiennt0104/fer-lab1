import React from "react";

function StudentProfile({ student, isOnline, onToggleStatus }) {
  const fullName = student.fullName.trim();

  return (
    <div>
      <div className="profile-header">
        <img
          src={student.avatar}
          alt={fullName}
          className="student-avatar"
        />
        <div className="profile-header-text">
          <div><strong>{fullName}</strong></div>
          <div>Student Profile Card</div>
          <div>{student.studentId}</div>
        </div>
      </div>

      <hr />

      <div>
        <p><strong>Information</strong></p>
        <p>
          {fullName} ({student.studentId}) - Class {student.className} - Subject{" "}
          {student.subject}
        </p>
        <p> <strong>Class:</strong> {student.className}</p>
        <p><strong> Subject:</strong> {student.subject}</p>
        <p>
          <strong>Hobbies:</strong>{" "}
          {student.hobbies.map((hobby, index) => (
            <span key={index}>
              {hobby}
              {index < student.hobbies.length - 1 ? ", " : ""}
            </span>
          ))}
        </p>
      </div>

      <div>
        <p>
          <strong>Current Student Status:</strong>
        </p>
        <p>
          {isOnline
            ? "Online - Student is available now"
            : "Offline - Student is not available now"}
        </p>
        <button
          type="button"
          className="btn btn-sm btn-success"
          onClick={onToggleStatus}
        >
          {isOnline ? "Switch to Offline" : "Switch to Online"}
        </button>
      </div>
    </div>
  );
}

export default StudentProfile;
