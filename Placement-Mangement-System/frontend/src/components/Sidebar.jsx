function Sidebar({ setSection, toggleTheme }) {
  return (
    <div className="sidebar">
      <h3 className="sidebar-title">PMS</h3>

      <button onClick={() => setSection("students")}>Students</button>
      <button onClick={() => setSection("addStudent")}>Add Student</button>
      <button onClick={() => setSection("users")}>Users</button>
      <button onClick={() => setSection("createUser")}>Create User</button>

      <hr />

      <button onClick={toggleTheme}>🌙 Dark Mode</button>
      <button className="logout-btn" onClick={() => window.location.href = "/"}>
        Logout
      </button>
    </div>
  );
}

export default Sidebar;
