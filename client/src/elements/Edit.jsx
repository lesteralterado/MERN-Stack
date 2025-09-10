import React, { useState, useEffect } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import axios from "axios";

function Edit() {
  const [student, setStudent] = useState({
    name: "",
    email: "",
    age: "",
    gender: "",
  });

  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    axios
      .get(`http://localhost:5000/get_student/${id}`)
      .then((res) => {
        if (res.data.length > 0) {
          setStudent(res.data[0]);
        }
      })
      .catch((err) => console.log(err));
  }, [id]);

  function handleSubmit(e) {
    e.preventDefault();

    axios
    .put(`http://localhost:5000/edit_user/${id}`, student)  // Change POST to PUT
    .then((res) => {
        console.log(res);
        navigate("/");
    })
    .catch((err) => console.log(err));
  }

  return (
    <div className="container-fluid vw-100 vh-100 bg-primary p-4">
      <h1>Edit User {id}</h1>
      <Link to="/" className="btn btn-success mb-3">Back</Link>

      <form onSubmit={handleSubmit}>
        <div className="form-group my-3">
          <label htmlFor="name">Name</label>
          <input
            value={student.name}
            type="text"
            name="name"
            required
            onChange={(e) => setStudent({ ...student, name: e.target.value })}
          />
        </div>
        <div className="form-group my-3">
          <label htmlFor="email">Email</label>
          <input
            value={student.email}
            type="email"
            name="email"
            required
            onChange={(e) => setStudent({ ...student, email: e.target.value })}
          />
        </div>
        <div className="form-group my-3">
          <label htmlFor="gender">Gender</label>
          <input
            value={student.gender}
            type="text"
            name="gender"
            required
            onChange={(e) => setStudent({ ...student, gender: e.target.value })}
          />
        </div>
        <div className="form-group my-3">
          <button type="submit" className="btn btn-success">Save</button>
        </div>
      </form>
    </div>
  );
}

export default Edit;