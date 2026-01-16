import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import { searchUser } from '../feature/userDetailSlice'

const Navbar = () => {
    const alluser = useSelector((state) => state.app.users)
    const dispatch = useDispatch();
    const [searchData, setsearchData] = useState('')

    useEffect(() => {
        dispatch(searchUser(searchData))

    }, [searchData, dispatch])

    return (
        <>
            <nav className="navbar navbar-expand-lg bg-body-tertiary">
                <div className="container-fluid">
                    <h4 className="navbar-brand" href="#">RTK</h4>
                    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
                        <span className="navbar-toggler-icon"></span>
                    </button>
                    <div className="collapse navbar-collapse" id="navbarSupportedContent">
                        <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                            <li className="nav-item">
                                <Link to="/" className="nav-link" >Create Post</Link>
                            </li>
                            <li className="nav-item">
                                <Link to="/Read" className="nav-link">All post{(alluser.length)}</Link>
                            </li>
                        </ul>
                        <form className="d-flex" role="search">
                            <input className="form-control me-2 w-50" type="search" placeholder="Search" aria-label="Search" onChange={(e) => setsearchData(e.target.value)} />
                        </form>
                    </div>
                </div>
            </nav>
        </>
    )
}

export default Navbar