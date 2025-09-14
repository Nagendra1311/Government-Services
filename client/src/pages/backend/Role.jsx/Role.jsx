import React, { useEffect } from 'react'
import Sidebar from '../../../components/Sidebar'
import { Link } from 'react-router-dom'
import { deleteRoleStart, getRoleStart } from '../../../redux/actions/role.action'
import { useDispatch, useSelector } from 'react-redux'

export default function Role() {
    const allRoles = useSelector(state => state.role.allRoles)
    const loginUser = useSelector(state => state.user.loginUser)
    const dispatch = useDispatch();
    const deleteRole = (data, id) => {
        dispatch(deleteRoleStart(data, id))
    }
    useEffect(() => {
        dispatch(getRoleStart())
    }, [])
    return (
        <>
            <div className='dashboard-container' >
                <div style={{ width: '25%' }}>
                    <Sidebar />
                </div>
                <div className='dashboard-item role-container'>
                    <div className='role'>
                        <h2>All Role</h2>
                        <Link to={`/${loginUser.status}/addrole`}><button>Add </button></Link>
                    </div>
                    <ul className='role-item'>
                        {
                            allRoles.length > 0 ? allRoles.map((role) => (

                                <div key={role._id}>
                                    <li>{role.role}</li>
                                    <button onClick={() => deleteRole(role.role, role._id)}>Delete</button>
                                </div>

                            )) : <div>
                                <li>No Role</li>

                            </div>
                        }
                    </ul>

                </div>
            </div>
        </>
    )
}
