import React, { useEffect, useState } from 'react'
import '../../css/LoginSignin.css'
import { Link, useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { addUserStart, getUserStart, loginUserStart } from '../../redux/actions/user.action'
import { getRoleStart } from '../../redux/actions/role.action'


const defaultLogin = {
    status: '',
    email: '',
    password: ''
}

export default function LoginSingUp() {
    const [loginData, setLoginData] = useState(defaultLogin)
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const allRoles = useSelector(state => state.role.allRoles)
    const loginUser = useSelector(state => state.user.loginUser)


    const loginhandle = (e) => {
        setLoginData({ ...loginData, [e.target.name]: e.target.value })

    }

    const loginSubmit = (e) => {
        e.preventDefault();
        dispatch(loginUserStart(loginData))
    }

    const getUser = () => {
        setTimeout(() => {
            if (loginUser.name) {
                navigate(`/${loginUser.status}/dashboard`)
            }
        }, 1000);
    }

    useEffect(() => {
        dispatch(getRoleStart())
        getUser()


    }, [loginUser.name])


    return (
        <div className="login-container">
            <div className='login-bg'>
                <h1>Lorem ipsum dolor  porro officiis.</h1>
                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolor, sit esse. Laborum accusamus, totam non ab delectus, labore, ducimus suscipit odio beatae reiciendis quas illum dolorem quia itaque. Quaerat, debitis?</p>
                <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Aperiam exercitationem, voluptatem adipisci expedita ab dolor! Veritatis pariatur a exercitationem at quos distinctio numquam culpa ut. Suscipit maxime iure non animi.</p>
            </div>

            <form onSubmit={loginSubmit}>
                <div className='loginregister'>

                    <h1>Sign In</h1>
                    <div className='loginregister-right'>
                        <div>
                            <select name="status" onChange={(e) => loginhandle(e)}>
                                <option hidden>Select Login Type</option>
                                <option value="Admin">Admin</option>
                                {
                                    allRoles.length > 0 && allRoles.map((role, index) => (

                                        <option key={index} value={`${role.role}`}>{role.role}</option>

                                    ))
                                }
                            </select>
                        </div>
                        <div>
                            <label htmlFor="">User Email</label>
                            <input type="email" name="email" onChange={(e) => loginhandle(e)} />
                        </div>
                        <div>
                            <label htmlFor="">User Password</label>
                            <input type="password" name="password" onChange={(e) => loginhandle(e)} />
                        </div>
                        <button type='submit' >Login</button>
                    </div>
                </div>
            </form>

        </div >
    )
}
