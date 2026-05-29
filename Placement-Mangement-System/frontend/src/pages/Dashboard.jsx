import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import Footer from "../components/Footer";

import {
  getStudents,
  addStudent,
  updateStudent,
  deleteStudent,
  getUsers,
  addUser,
  updateUser,
  deleteUser
} from "../services/api";

import "../styles/dashboard.css";

function Dashboard() {
  const [section, setSection] = useState("students");
  const [dark, setDark] = useState(false);

  const [students, setStudents] = useState([]);
  const [users, setUsers] = useState([]);

  const [isEditingStudent, setIsEditingStudent] = useState(false);
  const [isEditingUser, setIsEditingUser] = useState(false);

  const [student, setStudent] = useState({
    studentId: null,
    studentName: "",
    branch: "",
    course: "",
    yearOfPassing: "",
    cgpa: "",
    emailId: "",
    phoneNo: "",
    hallTicketNo: "",
    userId: ""
  });

  const [user, setUser] = useState({
    userId: null,
    userName: "",
    userPassword: "",
    userRole: ""
  });

  // Load students & users
  const loadData = () => {
    getStudents().then(res => setStudents(res.data));
    getUsers().then(res => setUsers(res.data));
  };

  useEffect(() => {
    loadData();
  }, []);

  // Reset forms
  const resetStudentForm = () => {
    setStudent({
      studentId: null,
      studentName: "",
      branch: "",
      course: "",
      yearOfPassing: "",
      cgpa: "",
      emailId: "",
      phoneNo: "",
      hallTicketNo: "",
      userId: ""
    });
    setIsEditingStudent(false);
  };

  const resetUserForm = () => {
    setUser({
      userId: null,
      userName: "",
      userPassword: "",
      userRole: ""
    });
    setIsEditingUser(false);
  };

  return (
    <div className={dark ? "app dark" : "app"}>
      <Sidebar
        setSection={setSection}
        toggleTheme={() => setDark(!dark)}
      />

      <div className="content-wrapper">
        <Header />

        <div className="content">

          {/* ================= STUDENTS LIST ================= */}
          {section === "students" && (
            <div className="card">
              <h3>Students</h3>

              <table>
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Branch</th>
                    <th>Course</th>
                    <th>CGPA</th>
                    <th>Action</th>
                  </tr>
                </thead>

                <tbody>
                  {students.map(s => (
                    <tr key={s.studentId}>
                      <td>{s.studentName}</td>
                      <td>{s.branch}</td>
                      <td>{s.course}</td>
                      <td>{s.cgpa}</td>
                      <td>
                        <div className="action-buttons">
                          <button
                            onClick={() => {
                              setStudent(s);
                              setIsEditingStudent(true);
                              setSection("addStudent");
                            }}
                          >
                            Edit
                          </button>

                          <button
                            className="danger"
                            onClick={() =>
                              deleteStudent(s.studentId).then(loadData)
                            }
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* ================= ADD / EDIT STUDENT ================= */}
          {section === "addStudent" && (
            <div className="card">
              <h3>{isEditingStudent ? "Edit Student" : "Add Student"}</h3>

              <div className="grid">
                <input
                  placeholder="Student Name"
                  value={student.studentName}
                  onChange={e =>
                    setStudent({ ...student, studentName: e.target.value })
                  }
                />

                <input
                  placeholder="Branch"
                  value={student.branch}
                  onChange={e =>
                    setStudent({ ...student, branch: e.target.value })
                  }
                />

                <input
                  placeholder="Course"
                  value={student.course}
                  onChange={e =>
                    setStudent({ ...student, course: e.target.value })
                  }
                />

                <input
                  placeholder="Year Of Passing"
                  value={student.yearOfPassing}
                  onChange={e =>
                    setStudent({ ...student, yearOfPassing: e.target.value })
                  }
                />

                <input
                  placeholder="CGPA"
                  value={student.cgpa}
                  onChange={e =>
                    setStudent({ ...student, cgpa: e.target.value })
                  }
                />

                <input
                  placeholder="Email ID"
                  value={student.emailId}
                  onChange={e =>
                    setStudent({ ...student, emailId: e.target.value })
                  }
                />

                <input
                  placeholder="Phone Number"
                  value={student.phoneNo}
                  onChange={e =>
                    setStudent({ ...student, phoneNo: e.target.value })
                  }
                />

                <input
                  placeholder="Hall Ticket No"
                  value={student.hallTicketNo}
                  onChange={e =>
                    setStudent({ ...student, hallTicketNo: e.target.value })
                  }
                />

                <input
                  placeholder="User ID"
                  value={student.userId}
                  onChange={e =>
                    setStudent({ ...student, userId: e.target.value })
                  }
                />
              </div>

              <button
                className="primary"
                onClick={() => {
                  const action = isEditingStudent
                    ? updateStudent(student.studentId, student)
                    : addStudent(student);

                  action.then(() => {
                    resetStudentForm();
                    setSection("students");
                    loadData();
                  });
                }}
              >
                {isEditingStudent ? "Update Student" : "Save Student"}
              </button>
            </div>
          )}

          {/* ================= USERS LIST ================= */}
          {section === "users" && (
            <div className="card">
              <h3>Users</h3>

              {users.map(u => (
                <div className="user-row" key={u.userId}>
                  <span>
                    {u.userName} ({u.userRole})
                  </span>

                  <div className="action-buttons">
                    <button
                      onClick={() => {
                        setUser(u);
                        setIsEditingUser(true);
                        setSection("createUser");
                      }}
                    >
                      Edit
                    </button>

                    <button
                      className="danger"
                      onClick={() => deleteUser(u.userId).then(loadData)}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* ================= CREATE / EDIT USER ================= */}
          {section === "createUser" && (
            <div className="card">
              <h3>{isEditingUser ? "Edit User" : "Create User"}</h3>

              <input
                placeholder="Username"
                value={user.userName}
                onChange={e =>
                  setUser({ ...user, userName: e.target.value })
                }
              />

              <input
                placeholder="Password"
                type="password"
                value={user.userPassword}
                onChange={e =>
                  setUser({ ...user, userPassword: e.target.value })
                }
              />

              <select
                value={user.userRole}
                onChange={e =>
                  setUser({ ...user, userRole: e.target.value })
                }
              >
                <option value="">Select Role</option>
                <option value="ADMIN">ADMIN</option>
                <option value="PLACEMENT">PLACEMENT</option>
                <option value="STUDENT">STUDENT</option>
              </select>

              <button
                className="primary"
                onClick={() => {
                  const action = isEditingUser
                    ? updateUser(user.userId, user)
                    : addUser(user);

                  action.then(() => {
                    resetUserForm();
                    setSection("users");
                    loadData();
                  });
                }}
              >
                {isEditingUser ? "Update User" : "Create User"}
              </button>
            </div>
          )}

        </div>

        <Footer />
      </div>
    </div>
  );
}

export default Dashboard;
