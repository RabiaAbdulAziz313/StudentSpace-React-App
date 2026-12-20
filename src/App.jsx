
import { useState } from "react";
import "./App.css";
import NameForm from "./NameForm";
import NameList from "./NameList";

function App() {
  const [names, setNames] = useState([]);

  function addName(name) {
    setNames([...names, name]);
  }

  function deleteName(index) {
    setNames(names.filter((_, i) => i !== index));
  }

  return (
    <div className="page">
      <nav className="navbar">
        <div className="brand">
          <span className="brand-icon">S</span>
          StudentSpace
        </div>
        <span className="nav-label">STUDENT DASHBOARD</span>
      </nav>

      <main className="main-content">
        <div className="welcome">
          <span className="eyebrow">YOUR PERSONAL WORKSPACE</span>
          <h1>Student Manager <span>✦</span></h1>
          <p>Organize and manage your student list with ease.</p>
        </div>

        <div className="stats">
          <div className="stat-card">
            <div className="stat-icon">👥</div>
            <div>
              <p>Total Students</p>
              <h2>{names.length}</h2>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon">✓</div>
            <div>
              <p>List Status</p>
              <h2>{names.length > 0 ? "Active" : "Empty"}</h2>
            </div>
          </div>
        </div>

        <section className="content-card">
          <div className="section-heading">
            <div>
              <h2>Add New Student</h2>
              <p>Enter a student's name below.</p>
            </div>
            <span className="plus-icon">＋</span>
          </div>

          <NameForm addName={addName} />

          <div className="divider"></div>

          <div className="list-heading">
            <div>
              <h2>Student Directory</h2>
              <p>Your saved student records</p>
            </div>
            <span className="count">{names.length} Records</span>
          </div>

          <NameList
            names={names}
            deleteName={deleteName}
          />
        </section>

        <footer>
          StudentSpace © 2026 · Built with React
        </footer>
      </main>
    </div>
  );
}

export default App;
