import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import Sidebar from '../../../components/Sidebar'
import profilePhoto from '../../../Assests/avatar.png'
import { getUserStart, loginUserStart } from '../../../redux/actions/user.action'



export default function Profile() {
    const dispatch = useDispatch();
    const loginUser = useSelector(state => state.user.loginUser)
    const allUsers = useSelector(state => state.user.allUsers)

    useEffect(() => {
        dispatch(getUserStart())
        if (user) {
            dispatch(loginUserStart(user))

        }
    }, [])

    const user = allUsers.find(user => user._id === loginUser._id)

    return (
        <>
            <div className='dashboard-container' >
                <div style={{ width: '25%' }}>
                    <Sidebar />
                </div>

                <div className='dashboard-item'>
                    <div className='userprofile'>
                        <div className='userprofile-1'>
                            <h1>Info Panel</h1>
                        </div>
                        <div className='userprofile-2'>
                            <div className='profile-photo' >
                                <img src={process.env.REACT_APP_BACKEND_API_URL + loginUser.image} alt='profile-photo' />
                                <Link to={`/${loginUser.status}/editprofile/${loginUser._id}`}>    <p allUsers={allUsers}>Update User Information</p></Link>
                            </div>
                        </div>

                        {
                            user && <div className='profile-details'>

                                <div className='row-1' >
                                    <div className='row-1-col-1'>
                                        <h4>User Status :</h4>
                                    </div>
                                    <div className='row-1-col-2'>
                                        <h4>{user.status}</h4>
                                    </div>
                                </div>
                                <hr />

                                <div className='row-1' >
                                    <div className='row-1-col-1'>
                                        <h4>Full Name :</h4>
                                    </div>
                                    <div className='row-1-col-2'>
                                        <h4>{user.name}</h4>
                                    </div>
                                </div>
                                <hr />

                                <div className='row-1' >
                                    <div className='row-1-col-1'>
                                        <h4>User Email :</h4>
                                    </div>
                                    <div className='row-1-col-2'>
                                        <h4>{user.email}</h4>
                                    </div>
                                </div>
                                <hr />

                                <div className='row-1' >
                                    <div className='row-1-col-1'>
                                        <h4>Contact :</h4>
                                    </div>
                                    <div className='row-1-col-2'>
                                        <h4>{user.contact}</h4>
                                    </div>
                                </div>
                                <hr />

                                <div className='row-1' >
                                    <div className='row-1-col-1'>
                                        <h4>User Address :</h4>
                                    </div>
                                    <div className='row-1-col-2'>
                                        <h4>{user.address}</h4>
                                    </div>
                                </div>



                            </div>
                        }
                    </div>
                </div>
            </div>
            {/* </div>
            </div> */}

        </>
    )
}
