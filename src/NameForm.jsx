
import { useState } from "react";

function NameForm({ addName }) {
  const [name, setName] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    if (name.trim() !== "") {
      addName(name.trim());
      setName("");
    }
  }

  return (
    <form className="name-form" onSubmit={handleSubmit}>
      <div className="input-wrapper">
        <span>👤</span>

        <input
          type="text"
          placeholder="Enter student full name..."
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </div>

      <button type="submit" className="add-button">
        + Add Student
      </button>
    </form>
  );
}

export default NameForm;
