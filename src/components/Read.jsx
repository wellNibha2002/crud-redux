import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { showUser, deleteUser } from '../feature/userDetailSlice';
import CustomModal from './CustomModal';
import { Link } from 'react-router-dom';

const Read = () => {
    const [id, setid] = useState();
    const [showPopup, setshowpopup] = useState();
    // const [isdelete, setisdelete] = useState(true);
    const [radioData, setradioData] = useState('');

    const dispatch = useDispatch(false);
    const { users, loading, searchData, deletedata } = useSelector((state) => state.app)

    const handledelete = (id) => {
        dispatch(deleteUser(id))
    }

    useEffect(() => {
        dispatch(showUser())

    }, [])

    if (loading) {
        return <h2>Loading</h2>
    }

    return (
        <>
            {showPopup && <CustomModal id={id} showPopup={showPopup} setshowpopup={setshowpopup} />}
            <h2>All data</h2>

            <input class="form-check-input" name='gender' checked={radioData === ""} type="radio" onChange={(e) => setradioData("")} />
            <label class="form-check-label">All</label>
            <input class="form-check-input" name='gender' checked={radioData === "Male"} value={"Male"} type="radio" onChange={(e) => setradioData(e.target.value)} />
            <label class="form-check-label">Male</label>
            <input class="form-check-input" name='gender' checked={radioData === "Female"} value={"Female"} type="radio" onChange={(e) => setradioData(e.target.value)} />
            <label class="form-check-label">Female</label>

            <div>
                {users &&

                    users.filter((ele) => {
                        if (searchData.length === 0) {
                            return ele
                        } else {
                            return ele.name.toLowerCase().includes(searchData.toLowerCase())
                        }
                    })

                        .filter((ele) => {
                            if (radioData === "Male") {
                                return ele.gender === radioData;
                            } else if (radioData === "Female") {
                                return ele.gender === radioData;
                            } else {
                                return ele
                            }
                        })

                        .map((ele) => (
                            <div key={ele.id} className="card w-50 mx-auto my-2">
                                <div className="card-body">
                                    <h5 className="card-title">{ele.name}</h5>
                                    <h6 className="card-subtitle mb-2 text-body-secondary">{ele.email}</h6>
                                    <p className="card-text">{ele.gender}</p>
                                    <button className="card-link" onClick={() => { setid(ele.id); setshowpopup(true) }}>View</button>
                                    <Link to={`/edit/${ele.id}`} className="card-link">Edit</Link>
                                    <Link onClick={() => handledelete(ele.id)} className="card-link">Delete</Link>
                                </div>
                            </div>
                        ))}
            </div>
        </>
    )
}

export default Read