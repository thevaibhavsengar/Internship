import AdminLayout from "../layouts/AdminLayout";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "../styles/table.css";
import { toast } from "react-toastify";

function ViewInterns() {
  const [interns, setInterns] = useState([]);
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    fetchInterns();
  }, []);

  async function fetchInterns() {
    try {
      const response = await axios.get("http://localhost:5000/interns");
      setInterns(response.data);
    } catch (error) {
      console.log(error);
    }
  }

  async function deleteIntern(id) {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this intern?"
    );

    if (!confirmDelete) return;

    try {
      await axios.delete(`http://localhost:5000/interns/${id}`);
      toast.success("Intern Deleted Successfully!");
      fetchInterns();
    } catch (error) {
      console.log(error);
    }
  }

  function editIntern(id) {
    navigate(`/register/${id}`);
  }

  const filteredInterns = interns.filter(
    (intern) =>
      intern.fullName.toLowerCase().includes(search.toLowerCase()) ||
      intern.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <AdminLayout>
      <div className="view-container">
        <div className="table-header">
          <h1>View Interns</h1>

          <input
            type="text"
            placeholder="Search by name or email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <table className="intern-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>College</th>
              <th>Batch</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {filteredInterns.length > 0 ? (
              filteredInterns.map((intern) => (
                <tr key={intern.id}>
                  <td>{intern.fullName}</td>
                  <td>{intern.email}</td>
                  <td>{intern.phone}</td>
                  <td>{intern.college}</td>
                  <td>{intern.batch}</td>

                  <td>
                    <button
                      className="edit-btn"
                      onClick={() => editIntern(intern.id)}
                    >
                      Edit
                    </button>

                    <button
                      className="delete-btn"
                      onClick={() => deleteIntern(intern.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" className="no-data">
                  No interns found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </AdminLayout>
  );
}

export default ViewInterns;