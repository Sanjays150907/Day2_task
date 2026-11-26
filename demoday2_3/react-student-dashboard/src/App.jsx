import "./App.css";

// Navbar Component
function Navbar() {
  return (
    <header>
      <h1>Student Dashboard</h1>
    </header>
  );
}

// Student Information
function StudentInfo() {
  return (
    <div className="student">
      <h2>Sanjay S</h2>
      <p>Computer Science Engineering</p>
      <p>First Year Student</p>
    </div>
  );
}

// Statistics Component
function Stats() {
  return (
    <div className="stats">
      <div className="box">
        <h2>8.5</h2>
        <p>CGPA</p>
      </div>

      <div className="box">
        <h2>95%</h2>
        <p>Attendance</p>
      </div>

      <div className="box">
        <h2>5</h2>
        <p>Projects</p>
      </div>
    </div>
  );
}

// Subjects Component
function Subjects() {
  return (
    <div className="subjects">
      <h2>My Subjects</h2>
      <ul>
        <li>Java Programming</li>
        <li>Database Management</li>
        <li>Artificial Intelligence</li>
        <li>Software Engineering</li>
      </ul>
    </div>
  );
}

// Main App
function App() {
  return (
    <div className="dashboard">
      <Navbar />
      <StudentInfo />
      <Stats />
      <Subjects />
    </div>
  );
}

export default App;
