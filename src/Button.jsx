import React from "react";

function Button({ onClick }) {
  return (
    <button
      onClick={onClick}
      style={{ padding: "8px 16px", cursor: "pointer" }}
    >
      Натисни мене
    </button>
  );
}

export default Button;
