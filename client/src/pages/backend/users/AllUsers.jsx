import React, { useEffect } from 'react'
import Sidebar from '../../../components/Sidebar'
import { Link, useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { deleteUserStart, getUserStart } from '../../../redux/actions/user.action'

export default function AllUser() {
    const loginUser = useSelector(state => state.user.loginUser)
    const allUsers = useSelector(state => state.user.allUsers)
    const navigate = useNavigate();
    const dispatch = useDispatch()

    const deleteUser = (user) => {
        dispatch(deleteUserStart(user))
    }

    useEffect(() => {
        dispatch(getUserStart())
    }, [])

    return (
        <>
            <div className='dashboard-container' >
                <div style={{ width: '25%' }}>
                    <Sidebar />
                </div>
                <div className='dashboard-item role-container'>
                    <div className='role'>
                        <h2>All Users</h2>
                        <Link to={`/${loginUser.status}/adduser`}><button>Add </button></Link>
                    </div>
                    <table className="table usertable">
                        <thead>
                            <tr>
                                <th>#</th>
                                <th>Image</th>
                                <th>Name</th>
                                <th>Contact</th>
                                <th>Email</th>
                                <th>Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {
                                allUsers.length > 0 && allUsers.map((user, index) => {
                                    if (user.status !== 'Admin') {
                                        return <tr key={index}  >
                                            <th >{index}</th>
                                            <th ><img src={process.env.REACT_APP_BACKEND_API_URL + user.image} alt="" style={{ width: "50px" }} /></th>
                                            <td>{user.name}</td>
                                            <td>{user.contact}</td>
                                            <td>{user.email}</td>
                                            <td className='d-flex '>
                                                <Link to={`/${loginUser.status}/edituser/${user._id}`}>   <button className='btn btn-warning me-2 m-2'>Edit</button></Link>
                                                <button className='btn btn-danger m-2' onClick={() => deleteUser(user)}>Delete</button>
                                            </td>

                                        </tr>
                                    }

                                })
                            }


                        </tbody>
                    </table>
                </div>
            </div>
        </>
    )
}
