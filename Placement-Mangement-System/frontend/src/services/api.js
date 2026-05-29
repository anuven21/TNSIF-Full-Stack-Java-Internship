import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:8080/api"
});

// LOGIN
export const login = (data) => API.post("/login", data);

// STUDENTS
export const getStudents = () => API.get("/students");
export const addStudent = (data) => API.post("/students", data);
export const updateStudent = (id, data) => API.put(`/students/${id}`, data);
export const deleteStudent = (id) => API.delete(`/students/${id}`);

// USERS
export const getUsers = () => API.get("/users");
export const addUser = (data) => API.post("/users", data);
export const updateUser = (id, data) => API.put(`/users/${id}`, data);
export const deleteUser = (id) => API.delete(`/users/${id}`);
