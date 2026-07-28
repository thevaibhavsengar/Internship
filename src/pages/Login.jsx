import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { FaUserShield, FaUser, FaLock } from "react-icons/fa";
import "../styles/login.css";
import axios from "axios";
import { toast } from "react-toastify";

function Login() {
  const navigate = useNavigate();

  const [loginData, setLoginData] = useState({
    username: "",
    password: "",
  });

  function handleChange(e) {
    const { name, value } = e.target;

    setLoginData({
      ...loginData,
      [name]: value,
    });
  }

  async function handleLogin(e) {
  e.preventDefault();

  try {
    const response = await axios.post("http://localhost:5000/login", loginData);

    if (response.data.success) {
      toast.success(response.data.message);

      localStorage.setItem("isLoggedIn", "true");
      localStorage.setItem("username", response.data.username);
      
      navigate("/admin");
    }
  } catch (error) {
    if (error.response) {
      toast.error(error.response.data.message);
    } else {
      toast.error("Server Error");
    }
  }
}

  return (
    <div className="login-page">
      <div className="login-card">

        <div className="login-header">
          <FaUserShield className="login-icon" />
          <h2>Internship Management System</h2>
          <p>Sign in to continue</p>
        </div>

        <form onSubmit={handleLogin}>

          <div className="input-group">
            <FaUser className="input-icon" />

            <input
              type="text"
              name="username"
              placeholder="Username"
              value={loginData.username}
              onChange={handleChange}
            />
          </div>

          <div className="input-group">
            <FaLock className="input-icon" />

            <input
              type="password"
              name="password"
              placeholder="Password"
              value={loginData.password}
              onChange={handleChange}
            />
          </div>

          <button type="submit" className="login-btn">
            Login
          </button>

        </form>

      </div>
    </div>
  );
}

export default Login;