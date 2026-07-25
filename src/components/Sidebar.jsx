import { useNavigate } from "react-router-dom";

function Sidebar() {
  const navigate = useNavigate();

  return (
    <div className="sidebar">
      <ul>
        <li onClick={() => navigate("/admin")}>
          Dashboard
        </li>

        <li onClick={() => navigate("/register")}>
          Register Intern
        </li>

        <li onClick={() => navigate("/view")}>
          View Interns
        </li>
      </ul>
    </div>
  );
}

export default Sidebar;