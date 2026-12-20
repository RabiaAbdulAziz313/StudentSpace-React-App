
function NameList({ names, deleteName }) {
  if (names.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-icon">📚</div>
        <h3>Your directory is empty</h3>
        <p>Add your first student using the form above.</p>
      </div>
    );
  }

  return (
    <div className="student-list">
      {names.map((name, index) => (
        <div className="student-item" key={index}>
          <div className="student-details">
            <div className="avatar">
              {name.charAt(0).toUpperCase()}
            </div>

            <div>
              <h3>{name}</h3>
              <p>
                Student #{String(index + 1).padStart(3, "0")}
              </p>
            </div>
          </div>

          <button
            className="delete-button"
            onClick={() => deleteName(index)}
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}

export default NameList;
