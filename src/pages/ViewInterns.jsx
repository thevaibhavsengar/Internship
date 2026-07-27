import AdminLayout from "../layouts/AdminLayout";

function ViewInterns({ interns, deleteIntern }) {
  return (
    <AdminLayout>
      <h1>View Interns</h1>

      <table border="1" cellPadding="10">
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
          {interns.map((intern, index) => (
            <tr key={index}>
              <td>{intern.fullName}</td>
              <td>{intern.email}</td>
              <td>{intern.phone}</td>
              <td>{intern.college}</td>
              <td>{intern.batch}</td>
               <td>
              <button onClick={() => deleteIntern(index)}>
                Delete
              </button>
            </td>
            </tr>
          ))}
        </tbody>
      </table>
    </AdminLayout>
  );
}

export default ViewInterns;