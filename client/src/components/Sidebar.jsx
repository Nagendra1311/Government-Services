import React from 'react'
import './css/Sidebar.css'
import image from '../Assests/dm-photo.jpg'
import { Link } from 'react-router-dom'
import { useSelector } from 'react-redux'
export default function Sidebar() {
    const loginUser = useSelector(state => state.user.loginUser)

    return (
        <>
            <div className='sidebar-container '>
                <div className='photo'>
                    <img src={process.env.REACT_APP_BACKEND_API_URL + loginUser.image} alt="" />
                </div>
                <h3>{loginUser.name}</h3>
                <div className='sidebar-option'>
                    <Link to={`/${loginUser.status}/profile`}>  <div>Profile</div></Link>
                    {
                        loginUser.status === 'Admin' && <>
                            <Link to={`/${loginUser.status}/alluser`}> <div>Users</div></Link>
                            <Link to={`/${loginUser.status}/roles`}> <div>Roles</div></Link>

                        </>
                    }
                    <Link to={`/${loginUser.status}/service`}>  <div>Services</div></Link>
                    <Link to={`/${loginUser.status}/publicmobile`}> <div>Our Public</div></Link>
                    <div>Program</div>
                    <div>Notice</div>
                </div>
            </div >
        </>
    )
}
