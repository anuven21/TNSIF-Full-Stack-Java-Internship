import { useState } from "react";
import { login } from "../services/api";

function Login() {
  const [userName, setUserName] = useState("");
  const [userPassword, setUserPassword] = useState("");
  const [show, setShow] = useState(false);

  const handleLogin = async () => {
    try {
      const res = await login({ userName, userPassword });
      alert("Login Success : " + res.data.userRole);
      window.location.href = "/dashboard";
    } catch {
      alert("Invalid Credentials");
    }
  };

  return (
    <div className="container mt-5 col-md-4">
      <div className="card p-4 shadow">
        <h3 className="text-center mb-3">Login</h3>

        <input
          className="form-control mb-3"
          placeholder="Username"
          onChange={(e) => setUserName(e.target.value)}
        />

        <div className="input-group mb-3">
          <input
            type={show ? "text" : "password"}
            className="form-control"
            placeholder="Password"
            onChange={(e) => setUserPassword(e.target.value)}
          />
          <button
            className="btn btn-outline-secondary"
            onClick={() => setShow(!show)}
          >
            {show ? "Hide" : "Show"}
          </button>
        </div>

        <button className="btn btn-primary w-100" onClick={handleLogin}>
          Login
        </button>
      </div>
    </div>
  );
}

export default Login;
