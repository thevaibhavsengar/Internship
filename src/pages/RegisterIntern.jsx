import AdminLayout from "../layouts/AdminLayout";
import "../styles/form.css";
import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";

function RegisterIntern() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [intern, setIntern] = useState({
    fullName: "",
    email: "",
    phone: "",
    college: "",
    batch: "",
  });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (id) {
      fetchIntern();
    }
  }, [id]);

  async function fetchIntern() {
    try {
      const response = await axios.get(`http://localhost:5000/interns/${id}`);
      setIntern(response.data);
    } catch (error) {
      console.log(error);
    }
  }

  function handleChange(event) {
    const { name, value } = event.target;

    setIntern({
      ...intern,
      [name]: value,
    });
  }

function validateForm() {
  let newErrors = {};

  if (!intern.fullName.trim()) {
    newErrors.fullName = "Full Name is required";
  }

  if (!intern.email.trim()) {
    newErrors.email = "Email is required";
  } else if (!/^\S+@\S+\.\S+$/.test(intern.email)) {
    newErrors.email = "Enter a valid email";
  }

  if (!intern.phone.trim()) {
    newErrors.phone = "Phone number is required";
  } else if (!/^[0-9]{10}$/.test(intern.phone)) {
    newErrors.phone = "Phone number must be 10 digits";
  }

  if (!intern.college.trim()) {
    newErrors.college = "College is required";
  }

  if (!intern.batch.trim()) {
    newErrors.batch = "Batch is required";
  }

  setErrors(newErrors);

  return Object.keys(newErrors).length === 0;
}

  async function handleSubmit(event) {
    event.preventDefault();

     if (!validateForm()) {
    return;
  }
    try {
      if (id) {
        await axios.put(`http://localhost:5000/interns/${id}`, intern);
        toast.success("Intern Updated Successfully!");
      } else {
        await axios.post("http://localhost:5000/register", intern);
        toast.success("Intern Registered Successfully!");
      }

      setIntern({
        fullName: "",
        email: "",
        phone: "",
        college: "",
        batch: "",
      });

      navigate("/view");
    } catch (error) {
      console.log(error);
     toast.error("Something went wrong!");
    }
  }

  return (
    <AdminLayout>
      <div className="form-container">
        <h1>{id ? "Update Intern" : "Register Intern"}</h1>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Full Name</label>
            <input
              type="text"
              name="fullName"
              value={intern.fullName}
              onChange={handleChange}
            />
            {errors.fullName && (
          <p className="error">{errors.fullName}</p>
)}
          </div>

          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              name="email"
              value={intern.email}
              onChange={handleChange}
               />
              {errors.email && (
  <p className="error">{errors.email}</p>
)}
          </div>

          <div className="form-group">
            <label>Phone</label>
            <input
              type="text"
              name="phone"
              value={intern.phone}
              onChange={handleChange}
              
            />
            {errors.phone && (
          <p className="error">{errors.phone}</p>
)}
          </div>

          <div className="form-group">
            <label>College</label>
            <input
              type="text"
              name="college"
              value={intern.college}
              onChange={handleChange}
            />
               {errors.college && (
          <p className="error">{errors.college}</p>
)}
          </div>

          <div className="form-group">
            <label>Batch</label>
            <input
              type="text"
              name="batch"
              value={intern.batch}
              onChange={handleChange}
            />
            {errors.batch && (
          <p className="error">{errors.batch}</p>
)}
          </div>

          <button type="submit" className="submit-btn">
            {id ? "Update" : "Register"}
          </button>
        </form>
      </div>
    </AdminLayout>
  );
}

export default RegisterIntern;