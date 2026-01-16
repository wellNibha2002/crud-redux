import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom'
import { updateUser } from '../feature/userDetailSlice';

const Update = () => {
    const { id } = useParams();
    const [updateData, setUpdataData] = useState()
    const { users, loading } = useSelector((state) => state.app);
     const dispatch = useDispatch();
     const neviget = useNavigate()

    const newData = (e) => {
        setUpdataData({...updateData, [e.target.name] : e.target.value})
          
    }
    // console.log("update data", updateData);
    
const handleUpdate = (e) => {
       e.preventDefault()
       dispatch(updateUser(updateData))
       neviget("/Read")
    }

    useEffect(() => {
        if (id) {
            const singleUser = users.filter((ele) => ele.id === id);
            setUpdataData(singleUser[0]);
        }

    }, [])



    return (
        <>
            <h2 className='my-2'>Update the data</h2>
            <form className='w-50 mx-auto my-5' onSubmit={handleUpdate}>
                <div className="mb-3">
                    <label className="form-label">Name</label>
                    <input type="taxt" name="name" className="form-control" value={updateData && updateData.name} onChange={newData} />
                </div>
                <div className="mb-3">
                    <label className="form-label">Email</label>
                    <input type="email" name='email' className="form-control" value={updateData && updateData.email} onChange={newData} />
                </div>
                <div className="mb-3">
                    <label className="form-label">Age</label>
                    <input type="number" name='age' className="form-control" value={updateData && updateData.age} onChange={newData} />
                </div>

                <div class="mb-3">
                    <input class="form-check-input" name='gender' value={"Male"} type="radio" checked={updateData && updateData.gender==="Male"} onChange={newData} />
                    <label class="form-check-label">Male</label>
                </div>
                <div class="mb-3">
                    <input class="form-check-input" name='gender' value={"Female"} type="radio" checked={updateData && updateData.gender==="Female"} onChange={newData} />
                    <label class="form-check-label">Female</label>
                </div>

                <button type="submit" className="btn btn-primary">Submit</button>

            </form>
        </>
    )
}

export default Update