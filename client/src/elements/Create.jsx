import React, { useState } from 'react'
import axios from 'axios'
import { Link, useNavigate } from 'react-router-dom'

function Create() {
    const [values, setValues] = useState ({
        name: '',
        email: '',
        gender: ''
    })

    const navigate = useNavigate()

    function handleSubmit(e) {
        e.preventDefault()

        if (!values.name || !values.email || !values.gender) {
            alert("All fields are required!");
            return;
          }

        axios.post('http://localhost:5000/add_user', values)
        .then((res) => {
            navigate('/')
            console.log(res)
        })
        .catch((err) => console.log(err))
    }
  return (
    <div className='container vh-100 vw-100 bg-primary'>
        <div className="row">
            <h3>Add Student</h3>
            <div className="d-flex justify-content-end">
                <Link to='/' className='btn btn-success'>Home</Link>
            </div>
            <form onSubmit={handleSubmit}>
                <div className="form-group my-3">
                    <label htmlFor="name">Name</label>
                    <input type="text" name='name' className="form-control" onChange={(e) => setValues({...values, name: e.target.value})} />
                </div>
                <div className="form-group my-3">
                    <label htmlFor="email">Email</label>
                    <input type="email" name='email' className="form-control" onChange={(e) => setValues({...values, email: e.target.value})} />
                </div>
                <div className="form-group my-3">
                <label htmlFor="gender">Gender</label>
                    <select
                      name="gender"
                      className="form-control"
                      onChange={(e) => setValues({ ...values, gender: e.target.value })}>
                      <option value="">Select Gender</option>
                      <option value="Male">Male</option>
                      <option value="Female">Female</option>
                      <option value="Others">Others</option>
                    </select>
                </div>
                <div className="form-group my-3">
                    <button type='submit' className="btn btn-success">Save</button>
                </div>
            </form>
        </div>
    </div>
  )
}

export default Create