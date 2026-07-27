import AdminLayout from "../layouts/AdminLayout";
import "../styles/form.css";
import { useState } from "react";

function RegisterIntern({ addIntern} ) {
  const [intern, setIntern] = useState({
    fullName: "",
    email: "",
    phone: "",
    college: "",
    batch: "",
});
  function handleChange(event) {
    const {name, value}= event.target
    
      setIntern({
        ...intern,
        [name]: value
      })
  }
  function handleSubmit(event) {
    event.preventDefault();
    
    console.log("Intern Added:", intern);

  setIntern({
    fullName: "",
    email: "",
    phone: "",
    college: "",
    batch: "",
  });

  addIntern(intern);
  }
  return (
    <AdminLayout>
      <h1>Register Intern</h1>

      <form onSubmit={handleSubmit}>
        <div>
          <label>Full Name</label>
          <br />
          <input 
          type="text"
          name="fullName"
          value={intern.fullName}
          onChange={handleChange}  />
        </div>

        <br />

        <div>
          <label>Email</label>
          <br />
          <input 
          type="email"
          name="email"
          value={intern.email}
          onChange={handleChange} 
          />
        </div>

        <br />

        <div>
          <label>Phone</label>
          <br />
          <input 
          type="text"
          name="phone"
          value={intern.phone}
          onChange={handleChange}  />
        </div>

        <br />

        <div>
          <label>College</label>
          <br />
          <input 
          type="text"
          name="college"
          value={intern.college}
          onChange={handleChange}  />
        </div>

        <br />

        <div>
          <label>Batch</label>
          <br />
          <input 
          type="text"
          name="batch"
          value={intern.batch}
          onChange={handleChange}  />
        </div>

        <br />

        <button type="submit">Register</button>
      </form>
    </AdminLayout>
  );
}

export default RegisterIntern;