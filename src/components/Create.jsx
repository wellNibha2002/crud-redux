import React, { useState } from 'react'
import { useDispatch } from 'react-redux';
import { createUser } from '../feature/userDetailSlice';
import { useNavigate } from 'react-router-dom';

const Create = () => {
    const [users, setUsers] = useState({});

    const navigate = useNavigate();

    console.log(users);

    const dispatch = useDispatch()

    const getUserData = (e) => {
        setUsers({ ...users, [e.target.name]: e.target.value })
        // console.log(users);

    }

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log("users...", users);
        dispatch(createUser(users));
        navigate('/Read')

    }

    return (
        <>
        <h2 className='my-2'>Fill the data</h2>
            <form className='w-50 mx-auto my-5' onSubmit={handleSubmit}>
                <div className="mb-3">
                    <label className="form-label">Name</label>
                    <input type="taxt" name="name" className="form-control" onChange={getUserData} />
                </div>
                <div className="mb-3">
                    <label className="form-label">Email</label>
                    <input type="email" name='email' className="form-control" onChange={getUserData} />
                </div>
                <div className="mb-3">
                    <label className="form-label">Age</label>
                    <input type="number" name='age' className="form-control" onChange={getUserData} />
                </div>

                <div class="mb-3">
                    <input class="form-check-input" name='gender' value={"Male"} type="radio" onChange={getUserData} />
                    <label class="form-check-label">Male</label>
                </div>
                <div class="mb-3">
                    <input class="form-check-input" name='gender' value={"Female"} type="radio" onChange={getUserData} />
                    <label class="form-check-label">Female</label>
                </div>

                <button type="submit" className="btn btn-primary">Submit</button>

            </form>
        </>
    )
}

export default Create