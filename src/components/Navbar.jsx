import "../styles/navbar.css";

const username = localStorage.getItem("username");

function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-left">
        <h2>Intern Management System</h2>
       <p>Welcome, {username}</p>
      </div>

      <div className="navbar-right">
        <span className="admin-badge">Admin</span>
      </div>
    </nav>
  );
}
localStorage.removeItem("username");

export default Navbar;