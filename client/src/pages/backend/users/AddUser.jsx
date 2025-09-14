import React, { useState } from 'react'
import Sidebar from '../../../components/Sidebar'
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { addUserStart } from '../../../redux/actions/user.action';

const defaultValue = {
    status: '',
    name: '',
    email: '',
    password: '',
    contact: '',
    address: '',
    image: ''

}
export default function AddUser() {
    const [editProfile, setEditProfile] = useState(defaultValue);
    const loginUser = useSelector(state => state.user.loginUser)
    const navigate = useNavigate()
    const dispatch = useDispatch();

    const allRoles = useSelector(state => state.role.allRoles)

    const registerhandle = (e) => {
        setEditProfile({ ...editProfile, [e.target.name]: e.target.value })
    }

    const uploadFiles = (event) => {
        setEditProfile((prevState) => ({
            ...prevState,
            image: event.target.files[0]
        }))
    }

    const submit = (e) => {
        e.preventDefault()
        console.log(editProfile);
        dispatch(addUserStart(editProfile));

        // setTimeout(() => {
        //     navigate(`/Admin/alluser`)
        // }, 1000);

    }
    return (
        <>
            <div className='dashboard-container' >
                <div style={{ width: '25%' }}>
                    <Sidebar />
                </div>
                <div className='dashboard-item'>
                    <div className='role'>
                        <h2>Add Users</h2>
                        <Link to={`/${loginUser.status}/alluser`}><button>Back </button></Link>
                    </div>

                    <form className='profile' onSubmit={submit}>
                        <div className='editprofile'>
                            <h1>Add User</h1>
                            <div className='editprofile-form'>
                                <div>
                                    <select type='status' name='status' onChange={(e) => registerhandle(e)}>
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
                                    <input type="text" name='name' onChange={(e) => registerhandle(e)} placeholder='Enter user name' />
                                </div>
                                <div>
                                    <label htmlFor="">User Email</label>
                                    <input type="email" name="email" onChange={(e) => registerhandle(e)} placeholder='Enter user email' />
                                </div>
                                <div>
                                    <label htmlFor=""> User Password</label>
                                    <input type="password" name="password" onChange={(e) => registerhandle(e)} placeholder='Enter your password' />
                                </div>
                                <div>
                                    <label htmlFor="">User Contact No</label>
                                    <input type="text" name="contact" onChange={(e) => registerhandle(e)} placeholder='Enter your contact no' />
                                </div>
                                <div>
                                    <label htmlFor="">User Address</label>
                                    <textarea name="address" rows="10" onChange={(e) => registerhandle(e)} placeholder='Enter your full address'></textarea>
                                </div>
                                <div className='filechoose'>
                                    <label htmlFor="image">Upload Image</label>
                                    <input type="file" id='image' name="image" onChange={uploadFiles} />
                                </div>
                                <button className='btn-profile' type='submit'>Add Profile</button>


                            </div >
                        </div >
                    </form >
                </div>
            </div>
        </>
    )
}
