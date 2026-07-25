import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import "../styles/dashboard.css";

function AdminLayout({ children }) {
  return (
    <>
      <Navbar />

      <div className="dashboard-container">
        <Sidebar />

        <div className="main-content">
          {children}
        </div>
      </div>
    </>
  );
}

export default AdminLayout;