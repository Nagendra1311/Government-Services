import React, { useEffect, useState } from 'react'
import Sidebar from '../../../components/Sidebar'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { editUserStart, getUserStart } from '../../../redux/actions/user.action'

const initialState = { address: "", contact: "", email: "", name: "", password: "", status: "", _id: "", image: "" }

export default function EditUser() {
    const [editUser, setEditUser] = useState(initialState);
    const allUsers = useSelector(state => state.user.allUsers);
    const loginUser = useSelector(state => state.user.loginUser);
    const allRoles = useSelector(state => state.role.allRoles);
    const dispatch = useDispatch()
    const navigate = useNavigate()
    const { id } = useParams()

    let { address, contact, email, name, password, status, image } = editUser


    useEffect(() => {
        dispatch(getUserStart())
        if (allUsers) {
            const user = allUsers.find(user => user._id === id)
            if (user) {
                setEditUser({
                    address: user.address,
                    contact: user.contact,
                    email: user.email,
                    name: user.name,
                    password: user.password,
                    status: user.status,
                    _id: user._id,
                    image: user.image,
                })
            }
        }
    }, [allUsers.length])


    const inputChange = (e) => {
        setEditUser({ ...editUser, [e.target.name]: e.target.value })
    }

    const uploadFiles = (event) => {
        setEditUser((prevState) => ({
            ...prevState,
            image: event.target.files[0]
        }))
    }

    const submit = (e) => {
        e.preventDefault()
        console.log(editUser);

        dispatch(editUserStart(editUser))

        setTimeout(() => {
            navigate(`/Admin/alluser`)
        }, 1000);
    }
    return (
        <>
            <div className='dashboard-container' >
                <div style={{ width: '25%' }}>
                    <Sidebar />
                </div>
                <div className='dashboard-item'>
                    <div className='role'>
                        <h2> Users</h2>
                        <Link to={`/Admin/alluser`}><button>Back </button></Link>
                    </div>


                    <form className='profile' onSubmit={submit}>
                        <div className='editprofile'>
                            <h1>Edit User</h1>
                            <div className='editprofile-form'>
                                <div>
                                    <select type='status' name='status' value={editUser.status} onChange={(e) => inputChange(e)}>
                                        <option hidden >Select Registration Type</option>
                                        {
                                            allRoles.length > 0 && allRoles.map((role, index) => (

                                                <option key={index} value={`${role.role}`}>{role.role}</option>

                                            ))
                                        }

                                    </select>
                                </div>
                                <div>
                                    <label htmlFor="">User Name</label>
                                    <input type="text" name='name' value={editUser.name} onChange={(e) => inputChange(e)} placeholder='Enter user name' />
                                </div>
                                <div>
                                    <label htmlFor="">User Email</label>
                                    <input type="email" name="email" value={editUser.email} onChange={(e) => inputChange(e)} placeholder='Enter user email' />
                                </div>
                                <div>
                                    <label htmlFor=""> User Password</label>
                                    <input type="password" name="password" value={editUser.password} onChange={(e) => inputChange(e)} placeholder='Enter your password' />
                                </div>
                                <div>
                                    <label htmlFor="">User Contact No</label>
                                    <input type="text" name="contact" value={editUser.contact} onChange={(e) => inputChange(e)} placeholder='Enter your contact no' />
                                </div>
                                <div>
                                    <label htmlFor="">User Address</label>
                                    <textarea name="address" rows="10" value={editUser.address} onChange={(e) => inputChange(e)} placeholder='Enter your full address'></textarea>
                                </div>
                                <div className='filechoose'>
                                    <label htmlFor="image">Upload Image</label>
                                    <input type="file" name="image" onChange={uploadFiles} />
                                </div>
                                <button className='btn-profile' type='submit'>Edit User</button>


                            </div >
                        </div >
                    </form >

                </div>
            </div>
        </>
    )
}
