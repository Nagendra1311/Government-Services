import React, { useEffect } from 'react'
import './Navbar.css'
import { Link, useLocation, useParams } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { logoutUserStart } from '../redux/actions/user.action';
export default function Navbar() {
    const { id } = useParams();
    const loginuser = useSelector(state => state.user.loginUser)
    const location = useLocation();

    let check = location.pathname.includes(`${loginuser.status}`)

    const dispatch = useDispatch();

    const logout = () => {
        dispatch(logoutUserStart())

    }
    useEffect(() => {

    }, [loginuser.name])

    return (
        <div className='navbar-3 postionsticky section' id={check ? 'dark' : 'light'}>
            <div className='list-items '>
                <div>
                    <Link to='/'>   <h2>  Sarkari Yojana </h2></Link>
                </div>

                <div className='navbar-right'>
                    <ul className='list-group'>
                        <Link to='/'> <li>Home</li></Link>
                        <Link to='/publicservices'> <li>Services</li></Link>
                        <Link to='/about'> <li>About</li></Link>
                        <Link to='/contact'> <li>Contact Us</li></Link>
                    </ul>
                    {
                        !loginuser.name && <Link to='/login'><button>Login</button></Link>
                    }
                    {
                        loginuser.name && <div>
                            <Link to={`/${loginuser.status}/dashboard`}>  <button> Dashboard</button></Link>
                            <Link to='/'>  <button onClick={logout}>Logout</button></Link>
                        </div>
                    }


                </div>
            </div>

        </div>
    )
}
