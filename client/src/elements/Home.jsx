import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

function Home() {
    const [data, setData] = useState([]);

    useEffect(() => {
        fetchStudents();
    }, []);

    const fetchStudents = () => {
        axios
            .get('http://localhost:5000/students')
            .then((res) => setData(res.data))
            .catch((err) => console.log(err));
    };

    const handleDelete = (id) => {
        if (window.confirm("Are you sure you want to delete this student?")) {
            axios
                .delete(`http://localhost:5000/delete_student/${id}`)
                .then(() => {
                    alert("Student deleted successfully!");
                    fetchStudents(); // Refresh the list after deletion
                })
                .catch((err) => console.log(err));
        }
    };

    return (
        <div className='container-fluid bg-primary vh-100 vw-100'>
            <h3>Students</h3>
            <div className="d-flex justify-content-end">
                <Link className='btn btn-success' to='/create'>Add Student</Link>
            </div>
            <table className='table table-striped table-bordered'>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Gender</th>
                        <th>Date of Enrolled</th>
                        <th>Actions</th> {/* Added Actions column */}
                    </tr>
                </thead>
                <tbody>
                    {data.map((student) => (
                        <tr key={student.id}>
                            <td>{student.id}</td>
                            <td>{student.name}</td>
                            <td>{student.email}</td>
                            <td>{student.gender}</td>
                            <td>{student.enrolllment_date}</td>
                            <td>
                                <Link className='btn mx-2 btn-success' to={`/read/${student.id}`}>Read</Link>
                                <Link className='btn mx-2 btn-primary' to={`/edit/${student.id}`}>Edit</Link>
                                <button className="btn mx-2 btn-danger" onClick={() => handleDelete(student.id)}>Delete</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default Home;