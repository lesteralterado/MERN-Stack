import React, { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import axios from 'axios';

function Read() {
    const [student, setStudent] = useState(null);
    const { id } = useParams();

    useEffect(() => {
        if (!id || id.trim() === "") return; // Ensure valid ID
    
        axios
            .get(`http://localhost:5000/get_student/${id}`) // ✅ Fixed URL syntax
            .then((res) => {
                if (res.data.length > 0 && res.data[0]) {
                    setStudent(res.data[0]); // ✅ Ensures valid data
                }
            })
            .catch((err) => console.error("Error fetching student:", err)); // ✅ Better error handling
    }, [id]); 
    

    if (!student) {
        return <h3>Loading student details...</h3>; // ✅ Show loading message
    }

    return (
        <div className='container-fluid vw-100 vh-100 bg-primary p-4'>
            <h1>User {id}</h1>
            <Link to="/" className='btn btn-success mb-3'>Back</Link>

            <ul className="list-group">
                <li className="list-group-item">
                    <b>ID: </b> {student.id}
                </li>
                <li className="list-group-item">
                    <b>Name: </b> {student.name}
                </li>
                <li className="list-group-item">
                    <b>Email: </b> {student.email}
                </li>
                <li className="list-group-item">
                    <b>Gender: </b> {student.gender}
                </li>
                <li className="list-group-item">
                    <b>Enrolled Date: </b> {student.enrolllment_date}
                </li>
            </ul>
        </div>
    );
}

export default Read;