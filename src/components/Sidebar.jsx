import { useNavigate, useLocation } from "react-router-dom";
import {
  FaHome,
  FaUserPlus,
  FaUsers,
  FaSignOutAlt,
} from "react-icons/fa";
import "../styles/sidebar.css";

function Sidebar() {
  const navigate = useNavigate();
  const location = useLocation();

  function handleLogout() {
    // Remove login status
    localStorage.removeItem("isLoggedIn");

    // Redirect to Login page
    navigate("/");
  }

  return (
    <div className="sidebar">
      <div>
        <div className="sidebar-logo">
          <h2>InternMS</h2>
        </div>

        <ul>
          <li
            className={location.pathname === "/admin" ? "active" : ""}
            onClick={() => navigate("/admin")}
          >
            <FaHome />
            <span>Dashboard</span>
          </li>

          <li
            className={location.pathname === "/register" ? "active" : ""}
            onClick={() => navigate("/register")}
          >
            <FaUserPlus />
            <span>Register Intern</span>
          </li>

          <li
            className={location.pathname === "/view" ? "active" : ""}
            onClick={() => navigate("/view")}
          >
            <FaUsers />
            <span>View Interns</span>
          </li>
        </ul>
      </div>

      <button className="logout-btn" onClick={handleLogout}>
        <FaSignOutAlt />
        <span>Logout</span>
      </button>
    </div>
  );
}

export default Sidebar;