import React, { useEffect, useState } from 'react'
import Sidebar from '../../../components/Sidebar'
import { useNavigate, useParams } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { editUserStart, getUserStart } from '../../../redux/actions/user.action'

const initialState = { address: "", contact: "", email: "", name: "", password: "", status: "", image: "" }

export default function Editprofile() {
    const [editProfile, setEditProfile] = useState(initialState);
    const loginUser = useSelector(state => state.user.loginUser);
    const [file, setFile] = useState('')
    const dispatch = useDispatch()
    const navigate = useNavigate()
    const { id } = useParams()

    useEffect(() => {
        setEditProfile(loginUser)
    }, [])

    let { address, contact, email, name, password, status, image } = editProfile

    const inputChange = (e) => {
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
        // if (loginUser._id === ) {

        // }
        dispatch(editUserStart(editProfile))

        setTimeout(() => {
            navigate(`/${loginUser.status}/profile`)
        }, 1000);
    }

    // console.log(loginUser);
    return (
        <>
            <div className='dashboard-container' >
                <div style={{ width: '25%' }}>
                    <Sidebar />
                </div>
                <div className='dashboard-item'>
                    <form className='profile' onSubmit={submit}>
                        <div className='editprofile'>
                            <h1>Edit Profile</h1>
                            <div className='editprofile-form'>
                                <div>
                                    <label htmlFor="">User Status</label>

                                    <select type='status' name='status' defaultValue={status} onChange={(e) => inputChange(e)}>
                                        <option hidden >Select Registration Type</option>
                                        <option value={status}>{status}</option>

                                    </select>
                                </div>
                                <div>
                                    <label htmlFor="">User Name</label>
                                    <input type="text" name='name' defaultValue={name} onChange={(e) => inputChange(e)} />
                                </div>
                                <div>
                                    <label htmlFor="">User Email</label>
                                    <input type="email" name="email" defaultValue={email} onChange={(e) => inputChange(e)} />
                                </div>
                                <div>
                                    <label htmlFor=""> User Password</label>
                                    <input type="password" name="password" defaultValue={password} onChange={(e) => inputChange(e)} />
                                </div>
                                <div>
                                    <label htmlFor="">User Contact No</label>
                                    <input type="text" name="contact" defaultValue={contact} onChange={(e) => inputChange(e)} />
                                </div>
                                <div>
                                    <label htmlFor="">User Address</label>
                                    <textarea name="address" id="" rows="10" defaultValue={address} onChange={(e) => inputChange(e)} placeholder='Enter your full address'></textarea>
                                </div>
                                <div className='filechoose'>
                                    <label htmlFor="image">Upload Image</label>
                                    <input type="file" name="image" onChange={uploadFiles} />
                                </div>
                                <button className='btn-profile' type='submit'>Edit Profile</button>


                            </div >
                        </div >
                    </form >
                </div >
            </div >
        </>
    )
}
