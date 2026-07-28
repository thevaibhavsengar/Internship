import AdminLayout from "../layouts/AdminLayout";
import { useNavigate } from "react-router-dom";
import "../styles/dashboard.css";

function AdminDashboard() {
  const navigate = useNavigate();

  return (
    <AdminLayout>
      <div className="dashboard">
        <div className="dashboard-header">
          <h1>Internship Management System</h1>
          <p>Manage interns efficiently with a simple dashboard.</p>
        </div>

        <div className="dashboard-cards">
          <div className="dashboard-card">
            <span className="icon">👨‍🎓</span>
            <h3>Total Interns</h3>
            <h2>12</h2>
          </div>

          <div className="dashboard-card">
            <span className="icon">📚</span>
            <h3>Active Batches</h3>
            <h2>3</h2>
          </div>

          <div className="dashboard-card">
            <span className="icon">👨‍🏫</span>
            <h3>Mentors</h3>
            <h2>5</h2>
          </div>
        </div>

        <div className="quick-actions">
          <h2>Quick Actions</h2>

          <div className="action-buttons">
            <button
              className="register-btn"
              onClick={() => navigate("/register")}
            >
              Register Intern
            </button>

            <button
              className="view-btn"
              onClick={() => navigate("/view")}
            >
              View Interns
            </button>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}

export default AdminDashboard;