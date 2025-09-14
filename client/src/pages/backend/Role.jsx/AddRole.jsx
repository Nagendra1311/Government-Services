import React, { useEffect, useState } from 'react'
import Sidebar from '../../../components/Sidebar'
import { Link, useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux';
import { addRoleStart, getRoleStart } from '../../../redux/actions/role.action';

export default function AddRole() {
    const [role, setRole] = useState({ role: '' });
    const navigate = useNavigate()
    const dispatch = useDispatch();
    const allRoles = useSelector(state => state.role.allRoles)
    const loginUser = useSelector(state => state.user.loginUser)
    const handleRole = (e) => {
        setRole({ ...role, [e.target.name]: e.target.value })
    }

    const submit = (e) => {
        e.preventDefault();
        const check = allRoles.filter((item) => item.role === role.role)
        console.log(role);
        if (check.length === 0) {
            dispatch(addRoleStart(role))
        } else {
            console.log(`${role.role} is already exist`);
        }
        setTimeout(() => {
            navigate('/Admin/roles')
        }, 1000)
    }

    return (
        <>
            <div className='dashboard-container' >
                <div style={{ width: '25%' }}>
                    <Sidebar />
                </div>
                <div className='dashboard-item role-container'>
                    <div className='role'>
                        <h2>Add Role</h2>
                        <Link to={`/${loginUser.status}/roles`}><button>Back </button></Link>
                    </div>
                    <form className='role-input' onSubmit={submit}>
                        <label htmlFor="">Add New Role</label><br />
                        <input type="text" placeholder='Enter your role' name='role' onChange={(e) => handleRole(e)} /><br />
                        <button type='submit'>Submit</button>
                    </form>
                </div>
            </div>
        </>
    )
}
