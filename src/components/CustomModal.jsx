import React from 'react'
import '../style/CustomModel.css'
import { useSelector } from 'react-redux';

const CustomModal = ({ id, showPopup, setshowpopup }) => {

    const alluser = useSelector((state) => state.app.users);
    const singleUser = alluser.filter((ele) => ele.id === id);

    return (
        <>
            <div className='modalBackground'>
                <div className='modalContainer'>
                    <button onClick={()=>setshowpopup(false)}>Close</button>
                    <h2>{singleUser[0].name}</h2>
                    <h3>{singleUser[0].email}</h3>
                    <h4>{singleUser[0].age}</h4>
                    <p>{singleUser[0].gender}</p>
                </div>
            </div>
        </>
    )
}

export default CustomModal